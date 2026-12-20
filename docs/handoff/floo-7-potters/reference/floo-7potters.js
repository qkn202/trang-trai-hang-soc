(function () {
  "use strict";

  const WIN_WALLET_REWARD = 200000;
  const LOSE_CURSE_MINUTES = 5;
  const MAX_STORED_BUBBLES = 48;
  const DEFAULT_VISIBLE_BUBBLES = 4;
  const EXPANDED_VISIBLE_BUBBLES = 20;
  const EVIL_CHAT_MAX_MESSAGES = 40;
  const EVIL_CHAT_MAX_CHARS = 200;

  /* ==========================================================================
     STYLE A HOGWARTS TAROT ART REGISTRY (29 WebP assets: 27 roles + back + bg)
     ========================================================================== */
  const DEFAULT_ART = {
    // Classic HPH (17)
    harry: "./assets/7p-art/card_harry.webp",
    ron: "./assets/7p-art/card_ron.webp",
    hermione: "./assets/7p-art/card_hermione.webp",
    dumbledore: "./assets/7p-art/card_dumbledore.webp",
    snape: "./assets/7p-art/card_snape.webp",
    lupin: "./assets/7p-art/card_lupin.webp",
    moody: "./assets/7p-art/card_moody.webp",
    hagrid: "./assets/7p-art/card_hagrid.webp",
    arthur: "./assets/7p-art/card_arthur.webp",
    fred: "./assets/7p-art/card_fred.webp",
    george: "./assets/7p-art/card_george.webp",
    mundungus: "./assets/7p-art/card_mundungus.webp",
    kingsley: "./assets/7p-art/card_kingsley.webp",
    bill: "./assets/7p-art/card_bill.webp",
    fleur: "./assets/7p-art/card_fleur.webp",
    tonks: "./assets/7p-art/card_tonks.webp",
    decoy: "./assets/7p-art/card_decoy.webp",
    // Classic 4T (5)
    voldemort: "./assets/7p-art/card_voldemort.webp",
    bellatrix: "./assets/7p-art/card_bellatrix.webp",
    lucius: "./assets/7p-art/card_lucius.webp",
    pettigrew: "./assets/7p-art/card_pettigrew.webp",
    fenrir: "./assets/7p-art/card_fenrir.webp",
    // MOD HPVN Expansion (5)
    mcgonagall: "./assets/7p-art/card_mcgonagall.webp",
    neville: "./assets/7p-art/card_neville.webp",
    draco: "./assets/7p-art/card_draco.webp",
    umbridge: "./assets/7p-art/card_umbridge.webp",
    jester: "./assets/7p-art/card_jester.webp",
    // Shared Frame Assets
    back: "./assets/7p-art/card_back.webp",
    table: "./assets/7p-art/table_bg.webp",
  };

  let customArtOverrides = null;

  function setAssets(map) {
    if (!map || typeof map !== "object") {
      customArtOverrides = null;
      return;
    }
    customArtOverrides = Object.assign({}, DEFAULT_ART, map);
  }

  function resolveArt(key, ctx) {
    if (ctx && ctx.artMap && ctx.artMap[key]) return ctx.artMap[key];
    if (customArtOverrides && customArtOverrides[key]) return customArtOverrides[key];
    if (typeof window !== "undefined" && window.FLOO_7P_ART && window.FLOO_7P_ART[key]) {
      return window.FLOO_7P_ART[key];
    }
    return DEFAULT_ART[key] || DEFAULT_ART.back;
  }

  /* ==========================================================================
     FULL 27 ROLES (22 CLASSIC + 5 MOD HPVN — qkn202/7-potters)
     ========================================================================== */
  const ROLES = {
    // === CLASSIC HPH (17) ===
    harry: {
      id: "harry",
      set: "CLASSIC",
      icon: "⚡",
      name: "Harry Potter",
      short: "Harry",
      faction: "HPH",
      title: "Kẻ Được Chọn",
      summary: "Tia Lửa Vàng tự cứu 1 lần khi bị tập kích trực diện (không câm lặng Voldemort). Sống sót tới Hang Sóc là HPH thắng!",
      nightAction: "escort",
      nightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    ron: {
      id: "ron",
      set: "CLASSIC",
      icon: "🧡",
      name: "Ron Weasley",
      short: "Ron",
      faction: "HPH",
      title: "Khiên Sinh Mệnh",
      summary: "Nếu Harry bị ám sát trực diện (hết Lửa Vàng & không có hộ tống/Hagrid), Ron (khi còn phe HPH) tự động xả thân chết thay Harry!",
      nightAction: "escort",
      nightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    hermione: {
      id: "hermione",
      set: "CLASSIC",
      icon: "📚",
      name: "Hermione Granger",
      short: "Hermione",
      faction: "HPH",
      title: "Phù Thủy Uyên Bác",
      summary: "Ban đêm Soi Danh Tính chính xác 1 người (phản phệ trước Harry/Voldemort; Snape hiện Tâm Trí Bất Khả Xâm Phạm). Ở bàn ≤ 6 người, chỉ 1 trong 2: Hermione hoặc Arthur.",
      nightAction: "hermione_scan",
      nightLabel: "📚 Soi Danh Tính",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    dumbledore: {
      id: "dumbledore",
      set: "CLASSIC",
      icon: "🧙",
      name: "Albus Dumbledore",
      short: "Dumbledore",
      faction: "HPH",
      title: "Hiệu Trưởng Vĩ Đại",
      summary: "Ban đêm tạo Khiên Protego chặn mọi đòn ám sát lên 1 mục tiêu (có thể tự bảo vệ; không lặp 2 đêm liên tiếp — reset nếu bỏ lượt/câm).",
      nightAction: "dumbledore_protect",
      nightLabel: "🧙 Bảo Vệ Protego",
      needsTarget: true,
      allowSelf: true,
      maxHp: 1,
    },
    snape: {
      id: "snape",
      set: "CLASSIC",
      icon: "🧪",
      name: "Severus Snape",
      short: "Snape",
      faction: "HPH",
      title: "Bậc Thầy Bế Quan",
      summary: "Bọc Lót Sectumsempra: cứu mục tiêu nếu bị tập kích, ngược lại bùa lạc phong ấn kỹ năng vòng sau. Bế Quan Bí Thuật ẩn thân trước Hermione, Arthur, Pettigrew & Gương Hai Chiều!",
      nightAction: "snape_guard",
      nightLabel: "🧪 Bọc Lót Sectumsempra",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    lupin: {
      id: "lupin",
      set: "CLASSIC",
      icon: "🌕",
      name: "Remus Lupin",
      short: "Lupin",
      faction: "HPH",
      title: "Thuốc Hồi Sinh (1 lần)",
      summary: "Sở hữu 1 lọ Thuốc Hồi Sinh bí mật ban đêm để cứu sống 1 người đã ngã xuống vào Rạng Sáng (bị ngắt nếu Lupin ngã cùng đêm).",
      nightAction: "lupin_revive",
      nightLabel: "🌕 Thuốc Hồi Sinh",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    moody: {
      id: "moody",
      set: "CLASSIC",
      icon: "👁️",
      name: "Mắt Điên Moody",
      short: "Moody",
      faction: "HPH",
      title: "Thần Sáng Khét Tiếng",
      summary: "Có 1 phát Bắn Lén Avada Ban Ngày hạ gục mục tiêu tức thì (xuyên 2❤️ Hagrid & Trốn Chuột; vẫn bắn được khi dính Kẹo Ngất Xỉu; bắn nhầm HPH tự vẫn!).",
      nightAction: "escort",
      nightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    hagrid: {
      id: "hagrid",
      set: "CLASSIC",
      icon: "🏍️",
      name: "Rubeus Hagrid",
      short: "Hagrid",
      faction: "HPH",
      title: "Mô-tô Bảo Kê (2 ❤️)",
      summary: "Đưa 1 người lên mô-tô bay bảo kê & đỡ đòn chí mạng (Chặng 1-2 né gọn 0 HP mất; Chặng 3+ mất 1 HP/đòn nhờ thể lực 2 ❤️ HP).",
      nightAction: "hagrid_escort",
      nightLabel: "🏍️ Mô-tô Bảo Kê",
      needsTarget: true,
      allowSelf: false,
      maxHp: 2,
    },
    arthur: {
      id: "arthur",
      set: "CLASSIC",
      icon: "🧭",
      name: "Arthur Weasley",
      short: "Arthur",
      faction: "HPH",
      title: "Trụ Cột Bộ Pháp Thuật",
      summary: "Ban đêm Soi Phe mục tiêu (HPH / 4T / Trung Lập; Snape & Voldemort ẩn thân Bế Quan). Ở bàn ≤ 6 người, chỉ 1 trong 2: Hermione hoặc Arthur.",
      nightAction: "arthur_scan",
      nightLabel: "🧭 Soi Phe",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    fred: {
      id: "fred",
      set: "CLASSIC",
      icon: "🍬",
      name: "Fred Weasley",
      short: "Fred",
      faction: "HPH",
      title: "Kẹo Ngất Xỉu",
      summary: "Mỗi đêm tặng Kẹo Ngất Xỉu cho 1 người còn sống khiến họ mất quyền biểu quyết Tước Đũa Ban Ngày (Kingsley miễn nhiễm).",
      nightAction: "fred_candy",
      nightLabel: "🍬 Tặng Kẹo Ngất Xỉu",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    george: {
      id: "george",
      set: "CLASSIC",
      icon: "🌑",
      name: "George Weasley",
      short: "George",
      faction: "HPH",
      title: "Bột Khói Mù Peru",
      summary: "Ban đêm rải Bột Khói Mù Peru khiến toàn bộ 4T bị SULK (mất quyền ám sát đêm đó). Cooldown nghỉ 1 đêm giữa mỗi lần rải!",
      nightAction: "george_powder",
      nightLabel: "🌑 Rải Khói Peru (SULK)",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: false,
      allowSelf: false,
      maxHp: 1,
    },
    mundungus: {
      id: "mundungus",
      set: "CLASSIC",
      icon: "🎒",
      name: "Mundungus Fletcher",
      short: "Mundungus",
      faction: "HPH",
      title: "Độn Thổ Thế Mạng",
      summary: "1 lần duy nhất khi bị ám sát chí mạng Ban Đêm: bản năng sinh tồn kích hoạt khẩn cấp cho phép chọn 1 người còn sống bất kỳ để chết thay mình!",
      nightAction: "escort",
      nightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    kingsley: {
      id: "kingsley",
      set: "CLASSIC",
      icon: "🛡️",
      name: "Kingsley Shacklebolt",
      short: "Kingsley",
      faction: "HPH",
      title: "Thần Sáng Hoàng Gia",
      summary: "Thế trận Chỉ Huy Ứng Cứu (100%): tự chặn đòn ám sát trực diện & cứu 1 đồng đội HPH ngã cùng đêm (cứu đồng đội hồi 1 đêm sau khi kích hoạt). Miễn nhiễm MỌI bùa câm lặng & Kẹo Ngất Xỉu!",
      nightAction: "kingsley_rescue",
      nightLabel: "🛡️ Chỉ Huy Ứng Cứu (100%)",
      altNightAction: "escort",
      altNightLabel: "✈️ Bay Hộ Tống",
      needsTarget: false,
      allowSelf: false,
      maxHp: 1,
    },
    bill: {
      id: "bill",
      set: "CLASSIC",
      icon: "🔑",
      name: "Bill Weasley",
      short: "Bill",
      faction: "HPH",
      title: "Phá Bùa Cổ Xưa",
      summary: "Ban đêm Phá Bùa gỡ sạch phong ấn kỹ năng & mất phiếu cho mục tiêu. Khi tử trận (Đêm/Ngày), tự động vạch trần 1 kẻ thuộc phe 4T còn sống!",
      nightAction: "bill_cleanse",
      nightLabel: "🔑 Phá Bùa Giải Ấn",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: true,
      maxHp: 1,
    },
    fleur: {
      id: "fleur",
      set: "CLASSIC",
      icon: "⚔️",
      name: "Fleur Delacour",
      short: "Fleur",
      faction: "HPH",
      title: "Lưỡi Kiếm Gryffindor",
      summary: "Ban đêm vung Lưỡi Kiếm Gryffindor: chém đúng 4T hạ gục tức thì xuyên khiên! Chém nhầm HPH/Trung Lập sẽ tự vẫn vì tội lỗi!",
      nightAction: "fleur_sword",
      nightLabel: "⚔️ Chém Kiếm Gryffindor",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    tonks: {
      id: "tonks",
      set: "CLASSIC",
      icon: "✨",
      name: "Nymphadora Tonks",
      short: "Tonks",
      faction: "HPH",
      title: "Phù Thủy Biến Hình",
      summary: "Khi tử trận do 4T ám sát Ban Đêm hoặc Tước Đũa Ban Ngày (không tính đòn tức thì Moody/Fleur, Mundungus thế mạng hay hy sinh hộ tống), kích hoạt khẩn cấp biến hình kế thừa vai trò người khác (ưu tiên người đã khuất, loại trừ Harry/Voldemort) để sống tiếp!",
      nightAction: "escort",
      nightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    decoy: {
      id: "decoy",
      set: "CLASSIC",
      icon: "🪞",
      name: "Bản Sao Harry",
      short: "Bản Sao",
      faction: "HPH",
      title: "Đa Quả Dịch Hộ Vệ",
      summary: "Bay Hộ Tống ban đêm + 1 lần duy nhất Lộ Diện Phong Ấn công khai thân phận và câm lặng kỹ năng 1 mục tiêu vòng tới.",
      nightAction: "escort",
      nightLabel: "🛡️ Bay Hộ Tống",
      altNightAction: "decoy_seal",
      altNightLabel: "🪞 Lộ Diện Phong Ấn (1 lần)",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },

    // === CLASSIC 4T (5) ===
    voldemort: {
      id: "voldemort",
      set: "CLASSIC",
      icon: "💀",
      name: "Chúa Tể Voldemort",
      short: "Voldemort",
      faction: "4T",
      title: "Chúa Tể Hắc Ám",
      summary: "Biết đồng minh 4T, ra lệnh Ám Sát chính mỗi đêm (hoặc Án Binh Bất Động). Voldemort ngã xuống → HPH THẮNG NGAY!",
      nightAction: "kill",
      nightLabel: "💀 Ám Sát",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    bellatrix: {
      id: "bellatrix",
      set: "CLASSIC",
      icon: "🔥",
      name: "Bellatrix Lestrange",
      short: "Bellatrix",
      faction: "4T",
      title: "Nữ Tử Thần Cuồng Tín",
      summary: "Biết đồng minh 4T & đề xuất mục tiêu ám sát. Nếu bị Tước Đũa Ban Ngày → kích hoạt Ám Sát Kép (2 mục tiêu) cho 4T đêm tới!",
      nightAction: "kill_vote",
      nightLabel: "💀 Đề Xuất Ám Sát",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    lucius: {
      id: "lucius",
      set: "CLASSIC",
      icon: "🐍",
      name: "Lucius Malfoy",
      short: "Lucius",
      faction: "4T",
      title: "Quý Tộc Xảo Quyệt",
      summary: "Ban đêm Soi Vai chính xác 1 mục tiêu (nhìn xuyên Snape). Nếu bị Tước Đũa Ban Ngày, Voldemort bị KHÓA không thể ám sát đêm tới!",
      nightAction: "lucius_spy",
      nightLabel: "🐍 Soi Vai Bí Mật",
      altNightAction: "kill_vote",
      altNightLabel: "💀 Đề Xuất Ám Sát",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    pettigrew: {
      id: "pettigrew",
      set: "CLASSIC",
      icon: "🐀",
      name: "Peter Pettigrew",
      short: "Đuôi Trùn",
      faction: "4T",
      title: "Đánh Hơi & Hóa Chuột",
      summary: "Ban đêm Đánh Hơi nhận diện đích danh Harry/Ron (Món Nợ Sinh Mệnh: không thể bỏ phiếu giết Harry). Lần đầu bị Tước Đũa Ban Ngày sẽ Hóa Chuột Đào Tẩu (mất phiếu ngày sau).",
      nightAction: "pettigrew_sniff",
      nightLabel: "🐀 Đánh Hơi Hang Sóc",
      altNightAction: "kill_vote",
      altNightLabel: "💀 Đề Xuất Ám Sát",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    fenrir: {
      id: "fenrir",
      set: "CLASSIC",
      icon: "🐺",
      name: "Fenrir Greyback",
      short: "Fenrir",
      faction: "4T",
      title: "Ma Sói Đồ Tể",
      summary: "1 lần duy nhất ban đêm (từ Đêm 2 trở đi) Cắn Chuyển Hóa 1 người không phải Harry/4T sang phe Tử Thần Thực Tử (bị Khói Peru & khiên Dumbledore/McGonagall/Neville chặn; giữ nguyên kỹ năng cũ!).",
      nightAction: "fenrir_bite",
      nightLabel: "🐺 Cắn Chuyển Hóa (1 lần)",
      altNightAction: "kill_vote",
      altNightLabel: "💀 Đề Xuất Ám Sát",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },

    // === MOD HPVN EXPANSION (5) ===
    mcgonagall: {
      id: "mcgonagall",
      set: "MOD_HPVN",
      icon: "🐈",
      name: "Minerva McGonagall",
      short: "McGonagall",
      faction: "HPH",
      title: "Hiệu Phó Hóa Mèo",
      summary: "Mỗi đêm hóa mèo vằn bí mật bọc lót bảo vệ bản thân hoặc 1 đồng minh khỏi đòn ám sát & vết cắn Fenrir (có thể che chắn cùng lượt với Dumbledore).",
      nightAction: "mcgonagall_shield",
      nightLabel: "🐈 Hóa Mèo Bọc Lót",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: true,
      maxHp: 1,
    },
    neville: {
      id: "neville",
      set: "MOD_HPVN",
      icon: "🗡️",
      name: "Neville Longbottom",
      short: "Neville",
      faction: "HPH",
      title: "Dũng Sĩ Gryffindor",
      summary: "Ban đêm rút Thanh Gươm Gryffindor thức tỉnh giải sạch phong ấn, chặn vết cắn Fenrir & bay hộ tống mục tiêu nếu chọn đồng minh!",
      nightAction: "neville_awaken",
      nightLabel: "🗡️ Thức Tỉnh Giải Ấn",
      altNightAction: "escort",
      altNightLabel: "🛡️ Bay Hộ Tống",
      needsTarget: true,
      allowSelf: true,
      maxHp: 1,
    },
    draco: {
      id: "draco",
      set: "MOD_HPVN",
      icon: "⚖️",
      name: "Draco Malfoy",
      short: "Draco",
      faction: "NEUTRAL",
      title: "Lằn Ranh Thiện Ác",
      summary: "Ẩn mình ở lằn ranh hai phe (soi phe & Hermione ban đầu hiện HPH/Hagrid). Từ Đêm 2 trở đi, 1 lần duy nhất chọn Đầu Quân cho Hội Phượng Hoàng hoặc Tử Thần Thực Tử!",
      nightAction: "draco_pledge_hph",
      nightLabel: "🦅 Theo Phe HPH",
      altNightAction: "draco_pledge_4t",
      altNightLabel: "🐍 Theo Phe 4T",
      needsTarget: false,
      allowSelf: false,
      maxHp: 1,
    },
    umbridge: {
      id: "umbridge",
      set: "MOD_HPVN",
      icon: "📜",
      name: "Dolores Umbridge",
      short: "Umbridge",
      faction: "NEUTRAL",
      title: "Sắc Lệnh Giáo Dục",
      summary: "Mỗi đêm ban hành Sắc Lệnh Giáo Dục tước quyền biểu quyết Ban Ngày của 1 người chơi (Kingsley miễn nhiễm). Sống sót cuối ván khi còn Trung Lập với ≥ 2 Sắc Lệnh (bàn ≤ 10p) / ≥ 3 (bàn ≥ 11p) nhận Đồng Thắng!",
      nightAction: "umbridge_decree",
      nightLabel: "📜 Ban Sắc Lệnh",
      needsTarget: true,
      allowSelf: false,
      maxHp: 1,
    },
    jester: {
      id: "jester",
      set: "MOD_HPVN",
      icon: "🃏",
      name: "Kẻ Hề Peeves",
      short: "Jester",
      faction: "NEUTRAL",
      title: "Yêu Tinh Quậy Phá",
      summary: "Mục tiêu duy nhất: lừa hội đồng Tước Đũa Ban Ngày lên chính mình! Nếu bị vote loại Ban Ngày → THẮNG NGAY LẬP TỨC (chết Đêm hoặc bắn lén không thắng)!",
      nightAction: "pass",
      nightLabel: "🃏 Quậy Ngầm (Ẩn Mình)",
      needsTarget: false,
      allowSelf: false,
      maxHp: 1,
    },
  };

  const ROLE_IDS = Object.keys(ROLES);
  const CLASSIC_HPH_POOL = [
    "ron", "hermione", "dumbledore", "snape", "lupin", "moody", "hagrid",
    "arthur", "fred", "george", "mundungus", "kingsley", "bill", "fleur", "tonks", "decoy",
  ];
  const CLASSIC_EVIL_POOL = ["bellatrix", "lucius", "pettigrew", "fenrir"];
  const MOD_HPH_EXTRA = ["mcgonagall", "neville"];
  const MOD_NEUTRAL_POOL = ["jester", "draco", "umbridge"];
  const HPH_CORE_UTILITY = ["hermione", "arthur", "dumbledore", "snape", "hagrid", "kingsley"];

  /* OPTIMAL_BALANCE_SPEC (qkn202/7-potters/src/lib/GameContext.tsx:594-607) */
  const OPTIMAL_BALANCE_SPEC = {
    4: { evil: 1, good: 3, stages: 4, desc: "1 4T vs 3 HPH · 4 Chặng bay" },
    5: { evil: 1, good: 4, stages: 4, desc: "1 4T vs 4 HPH · 4 Chặng bay" },
    6: { evil: 2, good: 4, stages: 4, desc: "2 4T vs 4 HPH · 4 Chặng bay" },
    7: { evil: 2, good: 5, stages: 5, desc: "2 4T vs 5 HPH · 5 Chặng bay" },
    8: { evil: 2, good: 6, stages: 5, desc: "2 4T vs 6 HPH · 5 Chặng bay" },
    9: { evil: 3, good: 6, stages: 5, desc: "3 4T vs 6 HPH · 5 Chặng bay" },
    10: { evil: 3, good: 7, stages: 5, desc: "3 4T vs 7 HPH · 5 Chặng bay" },
    11: { evil: 3, good: 8, stages: 6, desc: "3 4T vs 8 HPH · 6 Chặng bay" },
    12: { evil: 4, good: 8, stages: 6, desc: "4 4T vs 8 HPH · 6 Chặng bay · Phục Kích Kép Chặng 3" },
    13: { evil: 4, good: 9, stages: 6, desc: "4 4T vs 9 HPH · 6 Chặng bay · Phục Kích Kép Chặng 3" },
    14: { evil: 4, good: 10, stages: 6, desc: "4 4T vs 10 HPH · 6 Chặng bay · Phục Kích Kép Chặng 3" },
    15: { evil: 5, good: 10, stages: 6, desc: "5 4T vs 10 HPH · 6 Chặng bay · Phục Kích Kép · 2× Khói Peru" },
  };

  const FLIGHT_STAGES = {
    4: [
      { stage: 1, name: "Bầu Trời Surrey", short: "1. Surrey", mod: "Né đòn", safeEscort: true, isFinal: false },
      { stage: 2, name: "Mây Giông & Sấm Chớp", short: "2. Mây Giông", mod: "Né đòn", safeEscort: true, isFinal: false },
      { stage: 3, name: "Vòng Vây Phục Kích", short: "3. Phục Kích", mod: "Hộ tống hy sinh", safeEscort: false, isFinal: false },
      { stage: 4, name: "Hang Sóc", short: "4. Hang Sóc", mod: "Hạ cánh an toàn!", safeEscort: false, isFinal: true },
    ],
    5: [
      { stage: 1, name: "Bầu Trời Surrey", short: "1. Surrey", mod: "Né đòn", safeEscort: true, isFinal: false },
      { stage: 2, name: "Mây Giông & Sấm Chớp", short: "2. Mây Giông", mod: "Né đòn", safeEscort: true, isFinal: false },
      { stage: 3, name: "Vòng Vây Phục Kích", short: "3. Phục Kích", mod: "Hộ tống hy sinh", safeEscort: false, isFinal: false },
      { stage: 4, name: "Trạm Khóa Cảng", short: "4. Khóa Cảng", mod: "Hộ tống hy sinh", safeEscort: false, isFinal: false },
      { stage: 5, name: "Hang Sóc", short: "5. Hang Sóc", mod: "Hạ cánh an toàn!", safeEscort: false, isFinal: true },
    ],
    6: [
      { stage: 1, name: "Bầu Trời Surrey", short: "1. Surrey", mod: "Né đòn", safeEscort: true, isFinal: false },
      { stage: 2, name: "Mây Giông & Sấm Chớp", short: "2. Mây Giông", mod: "Né đòn", safeEscort: true, isFinal: false },
      { stage: 3, name: "Vòng Vây Phục Kích", short: "3. Phục Kích", mod: "Phục kích lớn!", safeEscort: false, isFinal: false },
      { stage: 4, name: "Trạm Trung Chuyển Nhà Tonks", short: "4. Nhà Tonks", mod: "Sơ cứu tạm thời", safeEscort: false, isFinal: false },
      { stage: 5, name: "Trạm Khóa Cảng", short: "5. Khóa Cảng", mod: "Hộ tống hy sinh", safeEscort: false, isFinal: false },
      { stage: 6, name: "Hang Sóc", short: "6. Hang Sóc", mod: "Hạ cánh an toàn!", safeEscort: false, isFinal: true },
    ],
  };

  const WEASLEY_ITEMS = {
    peru_powder: {
      id: "peru_powder",
      icon: "🌑",
      name: "Bột Khói Mù Peru",
      sub: "Chặn toàn bộ đòn ám sát đêm nay (SULK)",
      needsTarget: false,
      nightOnly: true,
    },
    fainting_candy: {
      id: "fainting_candy",
      icon: "🍬",
      name: "Kẹo Ngất Xỉu",
      sub: "Hủy phiếu Tước Đũa Ban Ngày của mục tiêu",
      needsTarget: true,
      nightOnly: false,
    },
    sirius_mirror: {
      id: "sirius_mirror",
      icon: "🪞",
      name: "Gương Hai Chiều",
      sub: "Soi phe mục tiêu (Snape ẩn thân)",
      needsTarget: true,
      nightOnly: false,
    },
  };

  const CHAOS_EVENTS = [
    { id: "peace", name: "Bầu Trời Yên Bình", desc: "Không có biến cố phép thuật nào đêm nay.", effect: "NONE", prob: 0.48 },
    { id: "light_shield", name: "Khiên Ánh Sáng", desc: "1 phù thủy ngẫu nhiên được bảo vệ khỏi đòn ám sát đêm nay!", effect: "SHIELD", prob: 0.26 },
    { id: "dark_vision", name: "Thiên Nhãn", desc: "1 phù thủy nhận được điềm báo thoáng qua trên tầng mây.", effect: "INFO", prob: 0.16 },
    { id: "voice_curse", name: "Lời Nguyền Câm Lặng", desc: "1 phù thủy bị khàn giọng — mất phiếu Tước Đũa Ngày tới (Kingsley miễn nhiễm)!", effect: "SILENCE", prob: 0.1 },
  ];

  const FALLBACK_USERS = [
    { id: "aries", name: "Aries", icon: "🐍", house: "slytherin", color: "#10b981" },
    { id: "kimchi", name: "Kimchi", icon: "🦡", house: "hufflepuff", color: "#f59e0b" },
    { id: "pangting", name: "pangting", icon: "🦅", house: "ravenclaw", color: "#3b82f6" },
    { id: "minhanh", name: "Minh Anh", icon: "🦁", house: "gryffindor", color: "#ef4444" },
    { id: "haidang", name: "Hải Đăng", icon: "🦐", house: "hufflepuff", color: "#eab308" },
    { id: "thaovy", name: "Thảo Vy", icon: "🫧", house: "ravenclaw", color: "#06b6d4" },
    { id: "baoan", name: "Bảo An", icon: "🔥", house: "gryffindor", color: "#f97316" },
    { id: "nhatminh", name: "Nhật Minh", icon: "🌱", house: "slytherin", color: "#22c55e" },
    { id: "giahan", name: "Gia Hân", icon: "🌙", house: "ravenclaw", color: "#818cf8" },
    { id: "khanhlinh", name: "Khánh Linh", icon: "🦊", house: "gryffindor", color: "#fb7185" },
    { id: "hoangnam", name: "Hoàng Nam", icon: "⚡", house: "hufflepuff", color: "#facc15" },
    { id: "thanhtam", name: "Thanh Tâm", icon: "🔮", house: "slytherin", color: "#2dd4bf" },
    { id: "ducanh", name: "Đức Anh", icon: "🦉", house: "ravenclaw", color: "#38bdf8" },
    { id: "myduyen", name: "Mỹ Duyên", icon: "✨", house: "hufflepuff", color: "#fbbf24" },
    { id: "quanghuy", name: "Quang Huy", icon: "🦁", house: "gryffindor", color: "#f87171" },
  ];

  const DEFAULT_CUSTOM_DECK = [
    "harry", "ron", "hermione", "dumbledore", "kingsley", "lupin", "bill", "fleur",
    "voldemort", "bellatrix", "lucius", "fenrir",
  ];

  /* ==========================================================================
     UTILS & PROCEDURAL WEBAUDIO SFX
     ========================================================================== */
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function clampInt(n, min, max, fallback) {
    const v = Number(n);
    if (!Number.isFinite(v)) return fallback;
    return Math.max(min, Math.min(max, Math.round(v)));
  }

  function defaultEscapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function defaultNowTime() {
    const d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  let sharedAudioCtx = null;
  const SFX_PRIORITY = {
    click: 1,
    chat: 2,
    weasley: 3,
    ward: 4,
    spell: 5,
    escort: 6,
    sectumsempra: 7,
    vote: 7,
    kill: 8,
    golden_flame: 9,
    loss: 10,
    win: 11,
  };

  function queueSfx(session, kind) {
    if (!kind) return;
    if ((SFX_PRIORITY[kind] || 0) >= (SFX_PRIORITY[session.pendingSfx] || 0)) {
      session.pendingSfx = kind;
    }
  }

  function playSfx(session, kind) {
    if (!kind || session.sfxEnabled === false) return;
    try {
      const AC = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
      if (!AC) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AC();
      if (sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume().catch(() => {});
      }
      const actx = sharedAudioCtx;
      const now = actx.currentTime;
      const tone = (freq, startOff, dur, type, vol, endFreq) => {
        const osc = actx.createOscillator();
        const gain = actx.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, now + startOff);
        if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOff + dur);
        gain.gain.setValueAtTime(0.0001, now + startOff);
        gain.gain.linearRampToValueAtTime(vol, now + startOff + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOff + dur);
        osc.connect(gain);
        gain.connect(actx.destination);
        osc.start(now + startOff);
        osc.stop(now + startOff + dur + 0.02);
      };

      if (kind === "click") {
        tone(540, 0, 0.055, "triangle", 0.03, 720);
      } else if (kind === "chat") {
        tone(660, 0, 0.07, "sine", 0.028, 880);
      } else if (kind === "weasley") {
        tone(523, 0, 0.08, "triangle", 0.036, 784);
        tone(784, 0.07, 0.12, "sine", 0.036, 1046);
      } else if (kind === "ward") {
        tone(220, 0, 0.12, "sawtooth", 0.032, 160);
        tone(170, 0.09, 0.15, "sawtooth", 0.032, 120);
      } else if (kind === "spell") {
        tone(440, 0, 0.12, "sine", 0.034, 659);
        tone(659, 0.07, 0.16, "triangle", 0.032, 880);
      } else if (kind === "escort") {
        tone(392, 0, 0.12, "triangle", 0.04, 587);
        tone(587, 0.08, 0.18, "sine", 0.04, 784);
      } else if (kind === "sectumsempra") {
        tone(980, 0, 0.09, "sawtooth", 0.03, 340);
        tone(520, 0.06, 0.15, "triangle", 0.036, 220);
      } else if (kind === "vote") {
        tone(494, 0, 0.11, "triangle", 0.038);
        tone(659, 0.08, 0.16, "sine", 0.038);
      } else if (kind === "kill") {
        tone(160, 0, 0.22, "sawtooth", 0.05, 58);
        tone(260, 0.02, 0.12, "triangle", 0.034, 98);
      } else if (kind === "golden_flame") {
        tone(523.25, 0, 0.1, "triangle", 0.042);
        tone(659.25, 0.07, 0.12, "triangle", 0.044);
        tone(783.99, 0.14, 0.14, "sine", 0.046);
        tone(1046.5, 0.22, 0.28, "sine", 0.05);
      } else if (kind === "loss") {
        tone(330, 0, 0.15, "triangle", 0.04, 294);
        tone(262, 0.13, 0.18, "triangle", 0.04, 220);
        tone(196, 0.28, 0.28, "sine", 0.044, 146);
      } else if (kind === "win") {
        tone(523.25, 0, 0.1, "triangle", 0.042);
        tone(659.25, 0.08, 0.1, "triangle", 0.044);
        tone(783.99, 0.16, 0.12, "triangle", 0.046);
        tone(1046.5, 0.24, 0.34, "sine", 0.054);
      }
    } catch (_) {
      // Safe fallback in headless environments
    }
  }

  /* ==========================================================================
     STATE HELPERS
     ========================================================================== */
  function getPlayer(session, uid) {
    if (!session || !Array.isArray(session.players) || !uid) return null;
    for (let i = 0; i < session.players.length; i++) {
      if (session.players[i].id === uid) return session.players[i];
    }
    return null;
  }

  function alivePlayers(session) {
    return (session.players || []).filter((p) => p.alive);
  }

  function deadPlayers(session) {
    return (session.players || []).filter((p) => !p.alive);
  }

  function aliveByFaction(session, faction) {
    return (session.players || []).filter((p) => p.alive && p.faction === faction);
  }

  function getBalanceSpec(playerCount) {
    const n = clampInt(playerCount, 4, 15, 6);
    return OPTIMAL_BALANCE_SPEC[n] || OPTIMAL_BALANCE_SPEC[6];
  }

  function getStageMeta(session, stageNum) {
    const list = FLIGHT_STAGES[session.totalStages] || FLIGHT_STAGES[4];
    const idx = Math.max(0, Math.min(list.length - 1, (stageNum || session.stage || 1) - 1));
    return list[idx];
  }

  function isLargeAmbushNight(session) {
    const voldy = session && session.players && session.players.find((p) => p.roleId === "voldemort" && p.alive);
    return Boolean(session && session.playerCount >= 12 && session.stage === 3 && voldy);
  }

  function isDoubleKillNight(session) {
    return Boolean(
      session &&
        ((session.flags && session.flags.bellatrixDoubleKillRound === session.round) ||
          isLargeAmbushNight(session))
    );
  }

  function isHumanDoubleKillNight(session, my) {
    return Boolean(
      session &&
        session.phase === "night" &&
        my &&
        my.alive &&
        my.roleId === "voldemort" &&
        my.silencedSkillRound !== session.round &&
        session.flags &&
        session.flags.luciusLockRound !== session.round &&
        isDoubleKillNight(session)
    );
  }

  function factionLabel(fac) {
    if (fac === "4T") return "🐍 4T";
    if (fac === "NEUTRAL") return "⚖️ Trung Lập";
    return "🦅 HPH";
  }

  function factionFullLabel(fac) {
    if (fac === "4T") return "🐍 Tử Thần Thực Tử";
    if (fac === "NEUTRAL") return "⚖️ Phe Trung Lập";
    return "🦅 Hội Phượng Hoàng";
  }

  function getDefaultTargetId(session, actorId) {
    const actor = getPlayer(session, actorId);
    const alive = alivePlayers(session);
    if (!actor || !alive.length) return null;
    const role = ROLES[actor.roleId];
    if (actor.faction === "4T" && session.phase === "night") {
      const non4t = alive.find((p) => p.faction !== "4T" && p.id !== actor.id);
      if (non4t) return non4t.id;
    }
    if (actor.roleId === "lupin" && !actor.lupinPotionUsed && session.phase === "night") {
      const dead = deadPlayers(session);
      if (dead.length) return dead[0].id;
    }
    if (actor.roleId === "dumbledore" && session.phase === "night") {
      const valid =
        alive.find((p) => p.id !== actor.lastProtectedTargetId && p.id !== actor.id) ||
        alive.find((p) => p.id !== actor.lastProtectedTargetId);
      if (valid) return valid.id;
    }
    const other = alive.find((p) => p.id !== actor.id);
    if (other) return other.id;
    if (role && role.allowSelf && actor.alive) return actor.id;
    return null;
  }

  function ensureValidSelectedTarget(session) {
    const my = getPlayer(session, session.myId);
    const cur = getPlayer(session, session.selectedTargetId);
    const needNon4t = Boolean(my && my.faction === "4T" && session.phase === "night");
    const allowDeadForLupin = Boolean(
      my && my.alive && my.roleId === "lupin" && !my.lupinPotionUsed && session.phase === "night"
    );
    const invalidAlive = !cur || (!cur.alive && !allowDeadForLupin);
    const invalidDaySelf = Boolean(session.phase === "day" && cur && cur.id === session.myId);
    const invalidFriendly = Boolean(needNon4t && cur && cur.faction === "4T");

    if (invalidAlive || invalidDaySelf || invalidFriendly) {
      session.selectedTargetId = getDefaultTargetId(session, session.myId);
    }

    if (isHumanDoubleKillNight(session, my)) {
      const non4tAlive = alivePlayers(session).filter((p) => p.faction !== "4T");
      if (!non4tAlive.some((p) => p.id === session.selectedTargetId)) {
        session.selectedTargetId = non4tAlive.length ? non4tAlive[0].id : null;
      }
      const cur2 = getPlayer(session, session.selectedSecondTargetId);
      if (!cur2 || !cur2.alive || cur2.faction === "4T" || cur2.id === session.selectedTargetId) {
        const secondCand = non4tAlive.find((p) => p.id !== session.selectedTargetId);
        session.selectedSecondTargetId = secondCand ? secondCand.id : null;
      }
    } else {
      session.selectedSecondTargetId = null;
    }
  }

  function clearTransientFlags(session) {
    if (Array.isArray(session.bubbles)) {
      for (let i = 0; i < session.bubbles.length; i++) {
        session.bubbles[i].isNew = false;
      }
    }
    session.fx = null;
    session.pendingSfx = null;
  }

  function pushBubble(session, bubble, ctx) {
    const nowTimeFn = ctx && typeof ctx.nowTime === "function" ? ctx.nowTime : defaultNowTime;
    const entry = {
      id: "spb-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      kind: bubble.kind || "chat",
      userId: bubble.userId || "system",
      author: bubble.author || "Merlin",
      icon: bubble.icon || "⚡",
      fxLabel: bubble.fxLabel || "",
      fxTone: bubble.fxTone || "",
      text: bubble.text || "",
      lines: Array.isArray(bubble.lines) ? bubble.lines.slice() : null,
      time: bubble.time || nowTimeFn(),
      isNew: true,
    };
    session.bubbles.push(entry);
    if (session.bubbles.length > MAX_STORED_BUBBLES) {
      session.bubbles = session.bubbles.slice(-MAX_STORED_BUBBLES);
    }
    return entry;
  }

  function recordMatchEvent(session, title, lines) {
    if (!Array.isArray(session.matchEvents)) session.matchEvents = [];
    session.matchEvents.push({
      round: session.round,
      stage: session.stage,
      phase: session.phase,
      title,
      summary: Array.isArray(lines) ? lines.slice() : [],
    });
  }

  function sanitizeCustomDeck(rawIds, playerCount) {
    const base = Array.isArray(rawIds)
      ? rawIds.filter((id) => Boolean(ROLES[id]))
      : DEFAULT_CUSTOM_DECK.slice();
    const out = ["harry", "voldemort"];
    for (let i = 0; i < base.length; i++) {
      const id = base[i];
      if (id === "harry" || id === "voldemort") continue;
      if (id === "decoy" || !out.includes(id)) {
        out.push(id);
      }
    }
    // Keep within requested playerCount (if caller supplied one)
    if (playerCount && out.length > playerCount) {
      return out.slice(0, playerCount);
    }
    return out;
  }

  /* ==========================================================================
     2-PHASE FAIR ROLE PICKER (CLASSIC 22 / MOD HPVN 27 / CUSTOM)
     ========================================================================== */
  function getMaxEvilCount(playerCount) {
    const n = clampInt(playerCount, 4, 15, 6);
    return Math.max(1, Math.min(5, Math.floor((n - 1) / 2)));
  }

  function pickRolesForTable(playerCount, preferredRole, gameMode, customRoleIds, customEvilCount) {
    const mode = gameMode === "MOD_HPVN" || gameMode === "CUSTOM" ? gameMode : "CLASSIC";
    const validPref = preferredRole && ROLES[preferredRole] ? preferredRole : "";
    const effectiveMode =
      mode === "CLASSIC" && validPref && ROLES[validPref].set === "MOD_HPVN" ? "MOD_HPVN" : mode;

    if (effectiveMode === "CUSTOM") {
      const deck = sanitizeCustomDeck(customRoleIds, null);
      while (deck.length < Math.max(4, playerCount || deck.length)) {
        const fillPool = CLASSIC_HPH_POOL.filter((r) => r !== "decoy" && !deck.includes(r));
        deck.push(fillPool.length ? pick(fillPool) : "decoy");
      }
      const trimmed = playerCount ? deck.slice(0, playerCount) : deck;
      if (validPref && !trimmed.includes(validPref)) {
        const replaceIdx = trimmed.findIndex((r) => r !== "harry" && r !== "voldemort");
        if (replaceIdx >= 0) trimmed[replaceIdx] = validPref;
      }
      // Guarantee Harry is always present in CUSTOM decks
      if (!trimmed.includes("harry")) {
        const hIdx = trimmed.findIndex((r) => r !== "voldemort" && r !== validPref && ROLES[r].faction === "HPH");
        const anyIdx = hIdx >= 0 ? hIdx : trimmed.findIndex((r) => r !== "voldemort" && r !== validPref);
        if (anyIdx >= 0) trimmed[anyIdx] = "harry";
      }
      // Engine safeguard: ensure evilCount < nonEvil so CUSTOM never starts already ended,
      // while NEVER dropping validPref if the caller explicitly chose a 4T role.
      const maxAllowedEvil = getMaxEvilCount(trimmed.length);
      const evilRoles = trimmed.filter((r) => ROLES[r].faction === "4T");
      const neutralRoles = trimmed.filter((r) => ROLES[r].faction === "NEUTRAL");
      const hphRoles = trimmed.filter((r) => ROLES[r].faction === "HPH");
      while (evilRoles.length > maxAllowedEvil) {
        let dropIdx = evilRoles.findIndex((r) => r !== "voldemort" && r !== validPref);
        if (dropIdx < 0) dropIdx = evilRoles.findIndex((r) => r !== validPref);
        if (dropIdx < 0) dropIdx = evilRoles.length - 1;
        const removed = evilRoles.splice(dropIdx, 1)[0];
        const fillCands = CLASSIC_HPH_POOL.filter((r) => r !== "decoy" && !hphRoles.includes(r) && r !== removed);
        hphRoles.push(fillCands.length ? fillCands[0] : "decoy");
      }
      return { evilRoles, hphRoles, neutralRoles, validPref, effectiveMode };
    }

    const n = clampInt(playerCount, 4, 15, 6);
    const spec = getBalanceSpec(n);
    const maxEvil = getMaxEvilCount(n);
    let evilCount =
      customEvilCount != null && Number.isFinite(Number(customEvilCount))
        ? clampInt(customEvilCount, 1, maxEvil, spec.evil)
        : spec.evil;

    // 1. Death Eaters (4T) — guarantee exact evilCount & total === n even when evilCount === 1 with non-Voldy 4T preferredRole
    const evilRoles = [];
    if (evilCount === 1 && validPref && ROLES[validPref].faction === "4T" && validPref !== "voldemort") {
      evilRoles.push(validPref);
    } else {
      evilRoles.push("voldemort");
      if (validPref && ROLES[validPref].faction === "4T" && validPref !== "voldemort") {
        evilRoles.push(validPref);
      }
    }
    const restEvil = shuffle(CLASSIC_EVIL_POOL.filter((r) => !evilRoles.includes(r)));
    while (evilRoles.length < evilCount && restEvil.length) {
      evilRoles.push(restEvil.shift());
    }
    const totalNonEvil = n - evilRoles.length;

    // 2. Neutrals (MOD HPVN — margin-aware so 6p never starves HPH; honor explicit Neutral preferredRole even at 4p)
    const neutralRoles = [];
    if (effectiveMode === "MOD_HPVN" && (n >= 5 || (validPref && ROLES[validPref].faction === "NEUTRAL"))) {
      const margin = totalNonEvil - evilRoles.length;
      let maxNeutral = n >= 14 && margin >= 5 ? 2 : margin >= 3 ? 1 : 0;
      if (validPref && ROLES[validPref].faction === "NEUTRAL" && maxNeutral < 1) {
        maxNeutral = 1;
      }
      if (validPref && ROLES[validPref].faction === "NEUTRAL") {
        neutralRoles.push(validPref);
      }
      const restNeutral = shuffle(MOD_NEUTRAL_POOL.filter((r) => !neutralRoles.includes(r)));
      while (neutralRoles.length < maxNeutral && restNeutral.length) {
        neutralRoles.push(restNeutral.shift());
      }
    }

    // 3. Order of the Phoenix (HPH)
    const hphCount = Math.max(1, totalNonEvil - neutralRoles.length);
    const hphRoles = ["harry"];
    if (validPref && ROLES[validPref].faction === "HPH" && validPref !== "harry") {
      hphRoles.push(validPref);
    }

    let hphPool = CLASSIC_HPH_POOL.slice();
    if (effectiveMode === "MOD_HPVN") {
      hphPool = hphPool.concat(MOD_HPH_EXTRA);
    }
    // Classic/MOD rule: for N <= 6, keep AT MOST one of Hermione OR Arthur (unless forced by preferredRole)
    if (n <= 6 && validPref !== "hermione" && validPref !== "arthur") {
      const dropId = Math.random() < 0.5 ? "arthur" : "hermione";
      hphPool = hphPool.filter((r) => r !== dropId);
    } else if (n <= 6 && validPref === "hermione") {
      hphPool = hphPool.filter((r) => r !== "arthur");
    } else if (n <= 6 && validPref === "arthur") {
      hphPool = hphPool.filter((r) => r !== "hermione");
    }

    // Guarantee at least one core info/protector role
    if (!hphRoles.some((r) => HPH_CORE_UTILITY.includes(r)) && hphRoles.length < hphCount) {
      const coreCands = HPH_CORE_UTILITY.filter((r) => hphPool.includes(r) && !hphRoles.includes(r));
      if (coreCands.length) hphRoles.push(pick(coreCands));
    }

    // Allow up to 2 decoys on larger rooms (mirrors GameContext.tsx:934-935)
    const expandedHphPool = n >= 9 ? hphPool.concat(["decoy"]) : hphPool;
    const restHph = shuffle(expandedHphPool.filter((r) => !hphRoles.includes(r)));
    while (hphRoles.length < hphCount) {
      if (restHph.length) {
        hphRoles.push(restHph.shift());
      } else {
        hphRoles.push("decoy");
      }
    }

    return { evilRoles, hphRoles, neutralRoles, validPref, effectiveMode };
  }

  function assignSeatsAndRoles(seatUsers, playerCount, preferredRole, prevEvilIds, prevKeyRoles, gameMode, customRoleIds, customEvilCount) {
    const picked = pickRolesForTable(playerCount, preferredRole, gameMode, customRoleIds, customEvilCount);
    const { evilRoles, hphRoles, neutralRoles, validPref, effectiveMode } = picked;
    const prevEvilSet = new Set(Array.isArray(prevEvilIds) ? prevEvilIds : []);
    const prevKeys = prevKeyRoles && typeof prevKeyRoles === "object" ? prevKeyRoles : {};
    const roleByUserId = {};

    if (validPref) {
      const human = seatUsers[0];
      roleByUserId[human.id] = validPref;
      const remEvil = evilRoles.slice();
      const remHph = hphRoles.slice();
      const remNeu = neutralRoles.slice();
      const spliceOne = (arr, id) => {
        const i = arr.indexOf(id);
        if (i >= 0) { arr.splice(i, 1); return true; }
        return false;
      };
      if (!spliceOne(remEvil, validPref) && !spliceOne(remHph, validPref)) {
        spliceOne(remNeu, validPref);
      }
      const others = seatUsers.slice(1);
      // Defensive alignment: never overflow HPH seats and never drop Harry
      while (remEvil.length + remNeu.length + remHph.length > others.length && remHph.length > 0) {
        const dIdx = remHph.findIndex((r) => r !== "harry");
        remHph.splice(dIdx >= 0 ? dIdx : remHph.length - 1, 1);
      }
      const freshForEvil = shuffle(others.filter((u) => !prevEvilSet.has(u.id)));
      const repeatForEvil = shuffle(others.filter((u) => prevEvilSet.has(u.id)));
      const ordered = freshForEvil.concat(repeatForEvil);

      const evilSeats = ordered.slice(0, remEvil.length);
      const remSeats = shuffle(ordered.slice(remEvil.length));
      const neuSeats = remSeats.slice(0, remNeu.length);
      const hphSeats = remSeats.slice(remNeu.length);

      shuffle(remEvil).forEach((r, i) => { if (evilSeats[i]) roleByUserId[evilSeats[i].id] = r; });
      shuffle(remNeu).forEach((r, i) => { if (neuSeats[i]) roleByUserId[neuSeats[i].id] = r; });
      shuffle(remHph).forEach((r, i) => { if (hphSeats[i]) roleByUserId[hphSeats[i].id] = r; });
    } else {
      // Guaranteed anti-repeat 4T (0% consecutive 4T whenever fresh players suffice)
      const freshForEvil = shuffle(seatUsers.filter((u) => !prevEvilSet.has(u.id)));
      const repeatForEvil = shuffle(seatUsers.filter((u) => prevEvilSet.has(u.id)));
      const ordered = freshForEvil.concat(repeatForEvil);

      const evilSeats = ordered.slice(0, evilRoles.length);
      const remSeats = shuffle(ordered.slice(evilRoles.length));
      const neuSeats = remSeats.slice(0, neutralRoles.length);
      const hphSeats = remSeats.slice(neutralRoles.length);

      shuffle(evilRoles).forEach((r, i) => { if (evilSeats[i]) roleByUserId[evilSeats[i].id] = r; });
      shuffle(neutralRoles).forEach((r, i) => { if (neuSeats[i]) roleByUserId[neuSeats[i].id] = r; });
      shuffle(hphRoles).forEach((r, i) => { if (hphSeats[i]) roleByUserId[hphSeats[i].id] = r; });

      // Hard-swap anti-repeat for Harry & Voldemort
      if (prevKeys.voldemort && roleByUserId[prevKeys.voldemort] === "voldemort" && evilSeats.length > 1) {
        const swapTarget = evilSeats.find((u) => u.id !== prevKeys.voldemort);
        if (swapTarget) {
          roleByUserId[prevKeys.voldemort] = roleByUserId[swapTarget.id];
          roleByUserId[swapTarget.id] = "voldemort";
        }
      }
      if (prevKeys.harry && roleByUserId[prevKeys.harry] === "harry" && hphSeats.length > 1) {
        const swapTarget = hphSeats.find((u) => u.id !== prevKeys.harry);
        if (swapTarget) {
          roleByUserId[prevKeys.harry] = roleByUserId[swapTarget.id];
          roleByUserId[swapTarget.id] = "harry";
        }
      }
    }

    const players = seatUsers.map((u, idx) => {
      const roleId = roleByUserId[u.id] || "decoy";
      const spec = ROLES[roleId] || ROLES.decoy;
      return {
        id: u.id,
        name: u.name,
        icon: u.icon || "🪄",
        house: u.house || "gryffindor",
        color: u.color || "#f59e0b",
        isHuman: idx === 0,
        roleId: spec.id,
        originalRoleId: spec.id,
        faction: spec.faction,
        alive: true,
        hp: spec.maxHp,
        maxHp: spec.maxHp,
        revealedRole: false,
        decoyRevealed: false,
        ratEscaped: false,
        moodyUsed: false,
        decoySealUsed: false,
        lupinPotionUsed: false,
        fenrirBiteUsed: false,
        mundungusSwapUsed: false,
        billRevealDone: false,
        dracoPledged: false,
        umbridgeDecreeCount: 0,
        georgeLastPowderRound: 0,
        kingsleyLastRescueRound: 0,
        bittenByFenrir: false,
        silencedSkillRound: 0,
        silencedVoteRound: 0,
        lastProtectedTargetId: null,
        knownIntel: [],
        diedCause: "",
        diedRound: 0,
      };
    });

    return { players, effectiveMode };
  }

  function buildSeatUsers(ctx, playerCount) {
    const safeCtx = ctx || {};
    const pool = Array.isArray(safeCtx.users) && safeCtx.users.length ? safeCtx.users : FALLBACK_USERS;
    const activeUser = safeCtx.activeUser || pool[0] || FALLBACK_USERS[0];
    const picked = [activeUser];
    const usedIds = new Set([activeUser.id]);

    for (let i = 0; i < pool.length && picked.length < playerCount; i++) {
      const u = pool[i];
      if (u && u.id && !usedIds.has(u.id)) {
        picked.push(u);
        usedIds.add(u.id);
      }
    }
    for (let i = 0; i < FALLBACK_USERS.length && picked.length < playerCount; i++) {
      const u = FALLBACK_USERS[i];
      if (!usedIds.has(u.id)) {
        picked.push(u);
        usedIds.add(u.id);
      }
    }
    return picked.slice(0, playerCount);
  }

  function initSessionFields(target, ctx, keepId, keepSfx) {
    const safeCtx = ctx || {};
    const prevFlags = target && target.flags ? target.flags : {};
    const prevEvilIds = Array.isArray(safeCtx.prevEvilIds)
      ? safeCtx.prevEvilIds
      : Array.isArray(prevFlags.prevEvilIds)
        ? prevFlags.prevEvilIds
        : [];
    const prevKeyRoles = safeCtx.prevKeyRoles || prevFlags.prevKeyRoles || {};

    const rawMode = safeCtx.gameMode !== undefined ? String(safeCtx.gameMode || "CLASSIC") : String(target.gameMode || "CLASSIC");
    const requestedMode = rawMode === "MOD_HPVN" || rawMode === "CUSTOM" ? rawMode : "CLASSIC";
    const customRoleIds = Array.isArray(safeCtx.customRoleIds)
      ? safeCtx.customRoleIds.slice()
      : Array.isArray(target.customRoleIds)
        ? target.customRoleIds.slice()
        : DEFAULT_CUSTOM_DECK.slice();

    const rawCount =
      safeCtx.playerCount != null
        ? Number(safeCtx.playerCount)
        : requestedMode === "CUSTOM"
          ? sanitizeCustomDeck(customRoleIds, null).length
          : Number(target.playerCount || 6);
    const playerCount = clampInt(rawCount, 4, 15, 6);
    const bal = getBalanceSpec(playerCount);
    const maxEvil = getMaxEvilCount(playerCount);
    const totalStages = bal.stages;

    const rawEvil = safeCtx.customEvilCount !== undefined ? safeCtx.customEvilCount : target.customEvilCount;
    const customEvilCount =
      rawEvil === null || rawEvil === undefined || rawEvil === "" || rawEvil === "auto"
        ? null
        : clampInt(rawEvil, 1, maxEvil, bal.evil);

    const rawPref =
      safeCtx.preferredRole !== undefined
        ? String(safeCtx.preferredRole || "")
        : String(target.preferredRole || "");
    const preferredRole = ROLES[rawPref] ? rawPref : "";

    const chaosEventsEnabled =
      safeCtx.chaosEventsEnabled !== undefined
        ? Boolean(safeCtx.chaosEventsEnabled)
        : target.chaosEventsEnabled !== undefined
          ? Boolean(target.chaosEventsEnabled)
          : requestedMode === "MOD_HPVN";

    const ghostVoteEnabled =
      safeCtx.ghostVoteEnabled !== undefined
        ? Boolean(safeCtx.ghostVoteEnabled)
        : target.ghostVoteEnabled !== undefined
          ? Boolean(target.ghostVoteEnabled)
          : requestedMode === "MOD_HPVN";

    const seatUsers = buildSeatUsers(safeCtx, playerCount);
    const { players, effectiveMode } = assignSeatsAndRoles(
      seatUsers,
      playerCount,
      preferredRole,
      prevEvilIds,
      prevKeyRoles,
      requestedMode,
      customRoleIds,
      customEvilCount
    );

    const newEvilIds = players.filter((p) => p.faction === "4T").map((p) => p.id);
    const harrySeat = players.find((p) => p.roleId === "harry");
    const voldySeat = players.find((p) => p.roleId === "voldemort");
    const peruCharges = newEvilIds.length >= 5 ? 2 : 1;

    target.id = keepId || "7p-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6);
    target.active = true;
    target.gameMode = effectiveMode;
    target.customRoleIds = sanitizeCustomDeck(customRoleIds, null);
    target.customEvilCount = effectiveMode === "CUSTOM" ? null : customEvilCount;
    target.evilCount = newEvilIds.length;
    target.chaosEventsEnabled = effectiveMode === "MOD_HPVN" ? chaosEventsEnabled : Boolean(safeCtx.chaosEventsEnabled);
    target.ghostVoteEnabled = effectiveMode === "MOD_HPVN" ? ghostVoteEnabled : Boolean(safeCtx.ghostVoteEnabled);
    target.playerCount = playerCount;
    target.preferredRole = preferredRole;
    target.totalStages = totalStages;
    target.stage = 1;
    target.round = 1;
    target.phase = "night";
    target.players = players;
    target.myId = seatUsers[0].id;
    target.selectedTargetId = null;
    target.selectedSecondTargetId = null;
    target.bubbles = [];
    target.showAllBubbles = false;
    target.evilChat = [];
    target.evilChatSeq = 0;
    target.evilChatDraft = "";
    target.evilChatSeenBy = {};
    target.showEvilChat = false;
    target.nightLog = [];
    target.matchEvents = [];
    target.chronicleLines = [];
    target.votes = {};
    target.ghostVotes = {};
    target.nightActions = {};
    target.weasleyChest = {
      peru_powder: { used: false, charges: peruCharges, maxCharges: peruCharges, usedBy: null, usedRound: 0 },
      fainting_candy: { used: false, charges: 1, maxCharges: 1, usedBy: null, usedRound: 0 },
      sirius_mirror: { used: false, charges: 1, maxCharges: 1, usedBy: null, usedRound: 0 },
    };
    target.pendingInterrupt = null;
    target.flags = {
      goldenFlameUsed: false,
      bellatrixDoubleKillRound: 0,
      luciusLockRound: 0,
      peruDarknessRound: 0,
      chaosShieldTargetId: null,
      chaosEventLast: "",
      rewardSettled: false,
      rewardSummary: "",
      lastWardRejection: "",
      humanDayChattedRound: 0,
      jesterWinnerId: null,
      umbridgeCoWinnerIds: [],
      chronicleCopied: false,
      evilIntel: { harryId: null, spiedRoles: {}, sniffedIds: [], sharedLogs: [] },
      aiIntel: { hermioneScans: {}, arthurScans: {}, confirmedEvilIds: [], confirmedGoodIds: [], lastVoteSummary: "" },
      prevEvilIds: newEvilIds,
      prevKeyRoles: {
        harry: harrySeat ? harrySeat.id : "",
        voldemort: voldySeat ? voldySeat.id : "",
      },
    };
    target.fxSeq = 1;
    target.fx = null;
    target.pendingSfx = null;
    target.sfxEnabled = keepSfx !== undefined ? Boolean(keepSfx) : true;
    target.showRules = false;
    target.showRoleCard = false;
    target.showWeasley = false;
    target.showSetup = false;
    target.showChronicle = false;
    target.expanded = Boolean(target.expanded);
    target.reviewBoard = false;
    target.roleCardFlipped = false;
    target.winnerFaction = null;
    target.winReason = "";

    ensureValidSelectedTarget(target);

    const stageMeta = getStageMeta(target, 1);
    const hphCount = players.filter((p) => p.faction === "HPH").length;
    const evilCount = players.filter((p) => p.faction === "4T").length;
    const neuCount = players.filter((p) => p.faction === "NEUTRAL").length;
    const modeLabel =
      effectiveMode === "MOD_HPVN" ? "MOD HPVN (27 vai)" : effectiveMode === "CUSTOM" ? "Tùy Biến" : "Cổ Điển (22 vai)";

    pushBubble(
      target,
      {
        kind: "system",
        author: "⚡ Chiến Dịch 7 Potters",
        icon: "🦉",
        fxLabel: "CHẶNG 1/" + totalStages,
        fxTone: "escort",
        text: `Phi đội ${playerCount} phù thủy [${modeLabel}] (${hphCount} 🦅 HPH vs ${evilCount} 🐍 4T${neuCount ? ` vs ${neuCount} ⚖️ Trung Lập` : ""}) rời Privet Drive! Chặng 1: ${stageMeta.name} (${stageMeta.mod})${peruCharges >= 2 ? " · Rương có 2× Khói Peru!" : ""}. Chọn ghế bên dưới & thi triển ma pháp Đêm 1!`,
      },
      safeCtx
    );

    return target;
  }

  /* ==========================================================================
     SILENCE & IMMUNITY HELPERS
     ========================================================================== */
  function isImmuneToSilence(player) {
    return Boolean(player && player.roleId === "kingsley");
  }

  function applySkillSilence(player, roundNum) {
    if (!player || isImmuneToSilence(player)) return false;
    player.silencedSkillRound = Math.max(player.silencedSkillRound || 0, roundNum);
    return true;
  }

  function applyVoteSilence(player, roundNum) {
    if (!player || isImmuneToSilence(player)) return false;
    player.silencedVoteRound = Math.max(player.silencedVoteRound || 0, roundNum);
    return true;
  }

  /* ==========================================================================
     WIN CONDITIONS, BILL DEATH REVEAL, CHRONICLE & REWARD SETTLEMENT
     ========================================================================== */
  function triggerBillDeathReveal(session, player, reportLines) {
    if (!player || (player.originalRoleId !== "bill" && player.roleId !== "bill")) return;
    if (player.faction !== "HPH") return;
    if (player.billRevealDone) return;
    player.billRevealDone = true;
    const aliveEvil = aliveByFaction(session, "4T");
    if (aliveEvil.length) {
      const exposed = pick(aliveEvil);
      exposed.revealedRole = true;
      const msg = `🔑 DI CHÚC PHÁ BÙA CỦA BILL! Trước khi ngã xuống, ${player.name} đã phá vỡ lớp ngụy trang, vạch trần ${exposed.name} (${ROLES[exposed.roleId].icon} ${ROLES[exposed.roleId].name}) là Tử Thần Thực Tử!`;
      if (Array.isArray(reportLines)) reportLines.push(msg);
      if (session.flags && session.flags.aiIntel && !session.flags.aiIntel.confirmedEvilIds.includes(exposed.id)) {
        session.flags.aiIntel.confirmedEvilIds.push(exposed.id);
      }
    }
  }

  function killPlayer(player, cause, round, session, reportLines, deferReveal) {
    if (!player || !player.alive) return;
    player.alive = false;
    player.hp = 0;
    player.revealedRole = true;
    player.diedCause = cause || "";
    player.diedRound = round || 0;
    if (session && !deferReveal) triggerBillDeathReveal(session, player, reportLines);
  }

  function evaluateWinCondition(session) {
    if (session.flags && session.flags.jesterWinnerId) {
      const j = getPlayer(session, session.flags.jesterWinnerId);
      return {
        winner: "NEUTRAL",
        reason: `🃏 KẺ HỀ PEEVES TOÀN THẮNG! ${j ? j.name : "Jester"} đã lừa hội đồng Tước Đũa đúng vào mình giữa Ban Ngày!`,
      };
    }

    const alive = alivePlayers(session);
    const voldy = session.players.find((p) => p.roleId === "voldemort");
    const harry = session.players.find((p) => p.roleId === "harry");
    const aliveHph = aliveByFaction(session, "HPH");
    const aliveEvil = aliveByFaction(session, "4T");
    const aliveNonEvil = alive.filter((p) => p.faction !== "4T");

    if (alive.length === 0) {
      return {
        winner: "NEUTRAL",
        reason: "⚖️ Cả hai phe đều ngã xuống trong trận không chiến khốc liệt!",
      };
    }
    if (voldy && !voldy.alive) {
      return {
        winner: "HPH",
        reason: "⚡ Chúa Tể Voldemort đã bị tiêu diệt! Bầu trời Anh Quốc sạch bóng Hắc Ám — Hội Phượng Hoàng toàn thắng!",
      };
    }
    if (harry && !harry.alive) {
      return {
        winner: "4T",
        reason: "💀 Harry Potter thật đã ngã xuống trên bầu trời đêm! Phe Tử Thần Thực Tử toàn thắng!",
      };
    }
    if (aliveEvil.length === 0 && aliveHph.length > 0) {
      return {
        winner: "HPH",
        reason: "🦅 Toàn bộ Tử Thần Thực Tử đã bị tước đũa! Phi đội hộ tống Harry hạ cánh an toàn!",
      };
    }
    if (aliveEvil.length === 0 && aliveHph.length === 0 && aliveNonEvil.length > 0) {
      return {
        winner: "NEUTRAL",
        reason: "⚖️ Cả phe Ánh Sáng lẫn Bóng Tối đều gục ngã — Phe Trung Lập sống sót sau cùng!",
      };
    }
    if (aliveEvil.length >= aliveNonEvil.length && aliveEvil.length > 0) {
      return {
        winner: "4T",
        reason: `🐍 Tử Thần Thực Tử áp đảo hoàn toàn trên bầu trời (${aliveEvil.length} 4T vs ${aliveNonEvil.length} đối kháng)!`,
      };
    }
    if (session.stage >= session.totalStages) {
      if (harry && harry.alive) {
        return {
          winner: "HPH",
          reason: "🏡 HẠ CÁNH AN TOÀN TẠI HANG SÓC! Harry Potter đã vượt qua mọi vòng vây — Hội Phượng Hoàng toàn thắng!",
        };
      }
      return {
        winner: "4T",
        reason: "💀 Phi đội chạm Hang Sóc nhưng Harry Potter không còn sống sót — Phe Tử Thần Thực Tử chiến thắng!",
      };
    }
    return null;
  }

  function generateChronicle(session) {
    const lines = [];
    const winnerLabel =
      session.winnerFaction === "HPH"
        ? "HỘI PHƯỢNG HOÀNG"
        : session.winnerFaction === "4T"
          ? "TỬ THẦN THỰC TỬ"
          : "PHE TRUNG LẬP";

    lines.push("══════════════════════════════════════");
    lines.push("📜 BIÊN NIÊN SỬ CHIẾN TRƯỜNG · 7 POTTERS");
    lines.push("══════════════════════════════════════");
    lines.push(`🏆 Phe Chiến Thắng: [${winnerLabel}]`);
    lines.push(`🎯 Lý do: ${session.winReason || "Trận chiến đã ngã ngũ."}`);
    lines.push(`🎮 Chế độ: ${session.gameMode} · ${session.playerCount} phù thủy · Chặng ${Math.min(session.stage, session.totalStages)}/${session.totalStages}`);
    if (session.flags && session.flags.umbridgeCoWinnerIds && session.flags.umbridgeCoWinnerIds.length) {
      const names = session.flags.umbridgeCoWinnerIds.map((id) => {
        const p = getPlayer(session, id);
        return p ? p.name : id;
      });
      lines.push(`📜 Đồng thắng (Sắc Lệnh Umbridge): ${names.join(", ")}`);
    }
    lines.push("──────────────────────────────────────");
    lines.push("👥 1. DANH TÍNH & TRẠNG THÁI CUỐI VÁN:");
    session.players.forEach((p) => {
      const r = ROLES[p.roleId] || ROLES.decoy;
      const st = p.alive ? "✨ Còn sống" : `💀 Ngã (${p.diedCause || "Tử trận"})`;
      const bite = p.bittenByFenrir ? " [Bị Fenrir cắn → 4T]" : "";
      lines.push(`  • ${p.name} — ${r.icon} ${r.name} (${p.faction})${bite} [${st}]`);
    });
    lines.push("──────────────────────────────────────");
    lines.push("🗺️ 2. DIỄN BIẾN TỪNG CHẶNG BAY & VÒNG ĐẤU:");
    if (Array.isArray(session.matchEvents) && session.matchEvents.length) {
      session.matchEvents.forEach((ev) => {
        lines.push(`  ▸ ${ev.title}`);
        (ev.summary || []).forEach((s) => lines.push(`     · ${s}`));
      });
    } else {
      lines.push("  ▸ Chưa có biến cố nào được ghi nhận.");
    }
    lines.push("──────────────────────────────────────");
    lines.push("🏁 3. TỔNG KẾT:");
    lines.push(`  • Còn sống sót: ${alivePlayers(session).length}/${session.playerCount} phù thủy.`);
    lines.push(`  • Tia Lửa Vàng Harry: ${session.flags && session.flags.goldenFlameUsed ? "Đã kích hoạt" : "Vẫn nguyên vẹn"}.`);
    if (session.flags && Array.isArray(session.flags.winnerIds) && session.flags.winnerIds.length) {
      const winNames = session.flags.winnerIds.map((id) => {
        const p = getPlayer(session, id);
        return p ? p.name : id;
      });
      lines.push(`  • 🏆 Đội thắng (+200.000 Gals/người): ${winNames.join(", ")}.`);
    }
    if (session.flags && Array.isArray(session.flags.loserIds) && session.flags.loserIds.length) {
      const loseNames = session.flags.loserIds.map((id) => {
        const p = getPlayer(session, id);
        return p ? p.name : id;
      });
      lines.push(`  • 🪄 Đội thua (bùa troll ${LOSE_CURSE_MINUTES} phút): ${loseNames.join(", ")}.`);
    }
    lines.push("══════════════════════════════════════");
    return lines;
  }

  function isPlayerWinner(session, player, winnerFaction, umbridgeCo) {
    if (!player) return false;
    if (winnerFaction === "NEUTRAL" && session.flags && session.flags.jesterWinnerId) {
      return player.id === session.flags.jesterWinnerId || (umbridgeCo || []).includes(player.id);
    }
    return player.faction === winnerFaction || (umbridgeCo || []).includes(player.id);
  }

  function formatViewerRewardSummary(session, viewer) {
    const flags = (session && session.flags) || {};
    if (!viewer) {
      return `🏆 Đội thắng nhận +200.000 Gals/người · 🪄 Đội thua dính bùa troll (${LOSE_CURSE_MINUTES} phút)!`;
    }
    const won = isPlayerWinner(session, viewer, session.winnerFaction, flags.umbridgeCoWinnerIds);
    if (won) {
      return `🏆 Chiến thắng! Đội thắng mỗi người nhận +200.000 Gals · Đội thua dính bùa troll (${LOSE_CURSE_MINUTES} phút)!`;
    }
    const cObj = Array.isArray(flags.loserCurses)
      ? flags.loserCurses.find((x) => x && x.id === viewer.id)
      : null;
    const curseLabel = (cObj && cObj.curseLabel) || "Bùa Troll";
    return `🪄 Thất bại! Bạn & đội thua dính ${curseLabel} (${LOSE_CURSE_MINUTES} phút) · Đội thắng nhận +200.000 Gals/người!`;
  }

  function finalizeGame(session, winnerFaction, reason, ctx) {
    session.phase = "end";
    session.active = false;
    session.pendingInterrupt = null;
    session.reviewBoard = false;
    session.winnerFaction = winnerFaction;
    session.winReason = reason;

    // Check Umbridge co-win (alive at end with >= 2 decrees on <=10p, >= 3 on >=11p)
    const umbridgeCo = [];
    for (let i = 0; i < session.players.length; i++) {
      const p = session.players[i];
      p.revealedRole = true;
      const reqDecrees = session.playerCount >= 11 ? 3 : 2;
      if (p.roleId === "umbridge" && p.faction === "NEUTRAL" && p.alive && (p.umbridgeDecreeCount || 0) >= reqDecrees) {
        umbridgeCo.push(p.id);
      }
    }
    session.flags.umbridgeCoWinnerIds = umbridgeCo;

    const my = getPlayer(session, session.myId);
    const humanWon = Boolean(my && isPlayerWinner(session, my, winnerFaction, umbridgeCo));

    if (!session.flags.rewardSettled) {
      session.flags.rewardSettled = true;
      const winnerIds = [];
      const winnerNames = [];
      const loserIds = [];
      const loserNames = [];
      const loserCurses = [];
      let myCurseLabel = "Bùa Troll";

      for (let i = 0; i < session.players.length; i++) {
        const p = session.players[i];
        if (isPlayerWinner(session, p, winnerFaction, umbridgeCo)) {
          winnerIds.push(p.id);
          winnerNames.push(p.name);
          if (ctx && typeof ctx.adjustWallet === "function") {
            ctx.adjustWallet(p.id, WIN_WALLET_REWARD);
          }
        } else {
          loserIds.push(p.id);
          loserNames.push(p.name);
          let curseLabel = "Bùa Troll";
          if (ctx && typeof ctx.applyRandomCurse === "function") {
            const curseRes = ctx.applyRandomCurse(p.id, LOSE_CURSE_MINUTES);
            if (curseRes && curseRes.label) curseLabel = curseRes.label;
          }
          loserCurses.push({ id: p.id, name: p.name, curseLabel });
          if (my && p.id === my.id) myCurseLabel = curseLabel;
        }
      }

      session.flags.winnerIds = winnerIds;
      session.flags.loserIds = loserIds;
      session.flags.loserCurses = loserCurses;

      session.flags.rewardSummary = humanWon
        ? `🏆 Chiến thắng! Đội thắng mỗi người nhận +200.000 Gals · Đội thua dính bùa troll (${LOSE_CURSE_MINUTES} phút)!`
        : `🪄 Thất bại! Bạn & đội thua dính ${myCurseLabel} (${LOSE_CURSE_MINUTES} phút) · Đội thắng nhận +200.000 Gals/người!`;

      if (ctx && typeof ctx.pushSystemNote === "function") {
        ctx.pushSystemNote(
          `⚡ 7 Potters: 🏆 Đội thắng (${winnerNames.join(", ")}) nhận +200.000 Gals/người · 🪄 Đội thua (${loserNames.join(", ")}) dính bùa troll (${LOSE_CURSE_MINUTES} phút)!`
        );
      }
    }

    session.chronicleLines = generateChronicle(session);

    session.fx = {
      type: humanWon ? "win" : "loss",
      label: humanWon ? "🏆 +200.000G/NGƯỜI" : "🪄 BÙA TROLL 5P",
      tone: humanWon ? "win" : "loss",
    };
    queueSfx(session, humanWon ? "win" : "loss");

    const revealSummary = session.players
      .map((p) => `${p.icon} ${p.name}: ${ROLES[p.roleId].icon} ${ROLES[p.roleId].short} (${p.faction})`)
      .join(" · ");

    const endTitle =
      winnerFaction === "HPH"
        ? "🦅 HỘI PHƯỢNG HOÀNG TOÀN THẮNG"
        : winnerFaction === "4T"
          ? "🐍 TỬ THẦN THỰC TỬ CHIẾN THẮNG"
          : "🃏 PHE TRUNG LẬP TOÀN THẮNG";

    const sharedSettlementNote = `🏆 Đội thắng nhận +200.000 Gals/người · 🪄 Đội thua dính bùa troll (${LOSE_CURSE_MINUTES} phút)!`;
    pushBubble(
      session,
      {
        kind: winnerFaction === "4T" ? "end-4t" : "end-hph",
        author: endTitle,
        icon: winnerFaction === "HPH" ? "🏆" : winnerFaction === "4T" ? "💀" : "🃏",
        fxLabel: winnerFaction === "4T" ? "4T THẮNG" : winnerFaction === "HPH" ? "HPH THẮNG" : "TRUNG LẬP",
        fxTone: winnerFaction === "4T" ? "kill" : "win",
        lines: [reason, sharedSettlementNote, "🎭 Lộ diện toàn bộ vai trò: " + revealSummary],
      },
      ctx
    );
  }

  /* ==========================================================================
     WEASLEY CHEST (Shared HPH Tools + 2x Peru at >=5 4T + Anti-Theft Ward)
     ========================================================================== */
  function useWeasleyItem(session, actorId, itemId, targetId, ctx) {
    const actor = getPlayer(session, actorId);
    const itemSpec = WEASLEY_ITEMS[itemId];
    const slot = session.weasleyChest && session.weasleyChest[itemId];
    if (!actor || !actor.alive || !itemSpec || !slot || session.phase === "end" || session.pendingInterrupt) return false;

    if (actor.faction === "4T") {
      session.flags.lastWardRejection =
        "🔒 Bùa Chống Trộm Weasley nổ lách tách! Đũa Hắc Ám không thể chạm vào Rương Bảo Bối của Fred & George!";
      session.fx = { type: "ward", label: "🔒 BÙA CHỐNG TRỘM!", tone: "kill" };
      queueSfx(session, "ward");
      return true;
    }

    const remCharges = slot.charges !== undefined ? slot.charges : slot.used ? 0 : 1;
    if (remCharges <= 0) return false;
    if (itemSpec.nightOnly && session.phase !== "night") return false;

    let target = null;
    if (itemSpec.needsTarget) {
      target = getPlayer(session, targetId || session.selectedTargetId);
      if (!target || !target.alive || target.id === actor.id) return false;
    }

    slot.charges = remCharges - 1;
    slot.used = slot.charges <= 0;
    slot.usedBy = actor.id;
    slot.usedRound = session.round;
    session.flags.lastWardRejection = "";

    if (itemId === "peru_powder") {
      session.flags.peruDarknessRound = session.round;
      session.fx = { type: "weasley", label: "🌑 KHÓI PERU!", tone: "sectumsempra" };
      queueSfx(session, "weasley");
      pushBubble(
        session,
        {
          kind: "system",
          author: "🎁 Rương Bảo Bối Weasley",
          icon: "🌑",
          fxLabel: "SULK ĐÊM " + session.round,
          fxTone: "sectumsempra",
          text: `🌑 Một thành viên Hội Phượng Hoàng đã rải Bột Khói Mù Peru! Bầu trời chìm trong bóng tối đặc quánh — toàn bộ đòn ám sát của 4T đêm nay bị vô hiệu hóa! (Còn ${slot.charges}/${slot.maxCharges || 1} lọ)`,
        },
        ctx
      );
      return true;
    }

    if (itemId === "fainting_candy") {
      const applied = applyVoteSilence(target, session.round);
      session.fx = { type: "weasley", label: "🍬 KẸO NGẤT XỈU!", tone: "escort" };
      queueSfx(session, "weasley");
      pushBubble(
        session,
        {
          kind: "system",
          author: "🎁 Rương Bảo Bối Weasley",
          icon: "🍬",
          fxLabel: applied ? "MẤT PHIẾU" : "MIỄN NHIỄM",
          fxTone: "escort",
          text: applied
            ? `🍬 ${target.name} lỡ ăn phải Kẹo Ngất Xỉu của nhà Weasley! Họ mất quyền biểu quyết Tước Đũa ở Ngày ${session.round}!`
            : `🛡️ ${target.name} (Kingsley) miễn nhiễm hoàn toàn với Kẹo Ngất Xỉu!`,
        },
        ctx
      );
      return true;
    }

    if (itemId === "sirius_mirror") {
      let mirrorResult = "";
      if (target.roleId === "snape") {
        mirrorResult = `🪞 Gương Hai Chiều (${target.name}): 🧪 Tâm Trí Bất Khả Xâm Phạm (Bế Quan Bí Thuật)`;
      } else {
        const effectiveFac = target.roleId === "draco" && !target.dracoPledged ? "HPH" : target.faction;
        const facUpper =
          effectiveFac === "4T" ? "🐍 TỬ THẦN THỰC TỬ" : effectiveFac === "NEUTRAL" ? "⚖️ PHE TRUNG LẬP" : "🦅 HỘI PHƯỢNG HOÀNG";
        mirrorResult = `🪞 Gương Hai Chiều (${target.name}): Thuộc phe ${facUpper}!`;
        if (effectiveFac === "4T" && !actor.isHuman && !session.flags.aiIntel.confirmedEvilIds.includes(target.id)) {
          session.flags.aiIntel.confirmedEvilIds.push(target.id);
        }
      }
      actor.knownIntel.push(mirrorResult);
      session.showRoleCard = true;
      session.fx = { type: "weasley", label: "🪞 GƯƠNG HAI CHIỀU!", tone: "escort" };
      queueSfx(session, "weasley");
      pushBubble(
        session,
        {
          kind: "system",
          author: "🎁 Rương Bảo Bối Weasley",
          icon: "🪞",
          fxLabel: "SOI PHE",
          fxTone: "escort",
          text: actor.isHuman
            ? `🪞 Bạn bí mật kích hoạt Gương Hai Chiều soi ${target.name} — kết quả đã ghi vào 📜 Mật Báo trong Thẻ Vai!`
            : `🪞 Ánh sáng bạc từ Gương Hai Chiều vừa lóe lên giữa màn mây!`,
        },
        ctx
      );
      return true;
    }

    return false;
  }

  /* ==========================================================================
     SMART AI NIGHT DECISIONS (ALL 27 ROLES)
     ========================================================================== */
  function chooseAiNightAction(session, player) {
    if (!player || !player.alive) return { type: "pass", targetId: null };
    if (player.silencedSkillRound === session.round && !isImmuneToSilence(player)) {
      return { type: "silenced", targetId: null };
    }

    const alive = alivePlayers(session);
    const dead = deadPlayers(session);
    const others = alive.filter((p) => p.id !== player.id);
    const non4tAlive = alive.filter((p) => p.faction !== "4T");
    const evilIntel = session.flags.evilIntel || { harryId: null, spiedRoles: {} };
    const aiIntel = session.flags.aiIntel || { hermioneScans: {}, arthurScans: {}, confirmedEvilIds: [], confirmedGoodIds: [] };

    if (!others.length) return { type: "pass", targetId: null };

    // Converted allies use kill_vote if they don't have a strong utility skill
    if (player.roleId === "voldemort") {
      if (session.flags.luciusLockRound === session.round) return { type: "locked", targetId: null };
      const candidates = non4tAlive.length ? non4tAlive : others;
      if (evilIntel.harryId) {
        const harryTarget = candidates.find((p) => p.id === evilIntel.harryId);
        if (harryTarget) return { type: "kill", targetId: harryTarget.id };
      }
      const highVal = candidates.find((p) => {
        const known = evilIntel.spiedRoles && evilIntel.spiedRoles[p.id];
        return known === "hermione" || known === "dumbledore" || known === "kingsley" || known === "moody" || known === "lupin";
      });
      if (highVal) return { type: "kill", targetId: highVal.id };
      const nonDecoy = candidates.filter((p) => !p.decoyRevealed);
      return { type: "kill", targetId: pick(nonDecoy.length ? nonDecoy : candidates).id };
    }

    if (player.roleId === "bellatrix") {
      const candidates = non4tAlive.length ? non4tAlive : others;
      return { type: "kill_vote", targetId: pick(candidates).id };
    }

    if (player.roleId === "lucius") {
      const voldyAlive = session.players.find((p) => p.roleId === "voldemort" && p.alive);
      const needKillVote =
        isDoubleKillNight(session) ||
        (voldyAlive && voldyAlive.silencedSkillRound === session.round);
      if (needKillVote && non4tAlive.length) {
        return { type: "kill_vote", targetId: pick(non4tAlive).id };
      }
      const spied = evilIntel.spiedRoles || {};
      const unspied = non4tAlive.filter((p) => !spied[p.id] && !p.revealedRole);
      const pool = unspied.length ? unspied : non4tAlive;
      return pool.length ? { type: "lucius_spy", targetId: pick(pool).id } : { type: "pass", targetId: null };
    }

    if (player.roleId === "pettigrew") {
      const voldyAlive = session.players.find((p) => p.roleId === "voldemort" && p.alive);
      const needKillVote =
        isDoubleKillNight(session) ||
        (voldyAlive && voldyAlive.silencedSkillRound === session.round);
      if (needKillVote && non4tAlive.length) {
        const nonKnownHarry = non4tAlive.filter((p) => p.id !== evilIntel.harryId);
        return { type: "kill_vote", targetId: pick(nonKnownHarry.length ? nonKnownHarry : non4tAlive).id };
      }
      const sniffed = evilIntel.sniffedIds || [];
      const unsniffed = non4tAlive.filter((p) => !sniffed.includes(p.id) && !p.revealedRole);
      const pool = unsniffed.length ? unsniffed : non4tAlive;
      return pool.length ? { type: "pettigrew_sniff", targetId: pick(pool).id } : { type: "pass", targetId: null };
    }

    if (player.roleId === "fenrir") {
      if (!player.fenrirBiteUsed && session.round >= 2) {
        const biteCandidates = non4tAlive.filter((p) => p.id !== evilIntel.harryId && !p.revealedRole);
        if (biteCandidates.length && (session.stage >= 2 || Math.random() < 0.55)) {
          return { type: "fenrir_bite", targetId: pick(biteCandidates).id };
        }
      }
      return non4tAlive.length ? { type: "kill_vote", targetId: pick(non4tAlive).id } : { type: "pass", targetId: null };
    }

    // Bitten HPH roles converted to 4T act strictly for 4T (never shield HPH or sabotage 4T!)
    if (player.bittenByFenrir && player.faction === "4T") {
      if (player.roleId === "hermione" && non4tAlive.length) {
        const spied = evilIntel.spiedRoles || {};
        const pool = non4tAlive.filter((p) => !spied[p.id] && !p.revealedRole);
        return { type: "hermione_scan", targetId: pick(pool.length ? pool : non4tAlive).id };
      }
      if (player.roleId === "arthur" && non4tAlive.length) {
        const spied = evilIntel.spiedRoles || {};
        const pool = non4tAlive.filter((p) => !spied[p.id] && !p.revealedRole);
        return { type: "arthur_scan", targetId: pick(pool.length ? pool : non4tAlive).id };
      }
      if (player.roleId === "fred" && non4tAlive.length) {
        return { type: "fred_candy", targetId: pick(non4tAlive).id };
      }
      if (player.roleId === "decoy" && !player.decoySealUsed && non4tAlive.length) {
        return { type: "decoy_seal", targetId: pick(non4tAlive).id };
      }
      return non4tAlive.length ? { type: "kill_vote", targetId: pick(non4tAlive).id } : { type: "pass", targetId: null };
    }

    if (player.roleId === "hermione") {
      const scanned = aiIntel.hermioneScans || {};
      const unscanned = others.filter((p) => !scanned[p.id] && !p.revealedRole);
      return { type: "hermione_scan", targetId: pick(unscanned.length ? unscanned : others).id };
    }

    if (player.roleId === "arthur") {
      const scanned = aiIntel.arthurScans || {};
      const unscanned = others.filter((p) => !scanned[p.id] && !p.revealedRole);
      return { type: "arthur_scan", targetId: pick(unscanned.length ? unscanned : others).id };
    }

    if (player.roleId === "dumbledore") {
      const valid = alive.filter((p) => p.id !== player.lastProtectedTargetId && !aiIntel.confirmedEvilIds.includes(p.id));
      const pool = valid.length ? valid : alive.filter((p) => p.id !== player.lastProtectedTargetId);
      return { type: "dumbledore_protect", targetId: pick(pool.length ? pool : alive).id };
    }

    if (player.roleId === "snape") {
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "snape_guard", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "hagrid") {
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "hagrid_escort", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "kingsley") {
      return { type: "kingsley_rescue", targetId: null };
    }

    if (player.roleId === "lupin") {
      if (!player.lupinPotionUsed && dead.length > 0) {
        const deadAllies = dead.filter((p) => p.faction === player.faction);
        if (deadAllies.length) {
          return { type: "lupin_revive", targetId: pick(deadAllies).id };
        }
      }
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "escort", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "fred") {
      const evilSuspect = others.find((p) => aiIntel.confirmedEvilIds.includes(p.id) || p.ratEscaped);
      return { type: "fred_candy", targetId: (evilSuspect || pick(others)).id };
    }

    if (player.roleId === "george") {
      const onCooldown = player.georgeLastPowderRound === session.round - 1;
      if (!onCooldown && (isDoubleKillNight(session) || (session.stage >= 2 && Math.random() < 0.42))) {
        return { type: "george_powder", targetId: null };
      }
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "escort", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "bill") {
      const silenced = alive.find((p) => p.silencedSkillRound === session.round || p.silencedVoteRound === session.round);
      if (silenced) return { type: "bill_cleanse", targetId: silenced.id };
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "escort", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "neville") {
      const silenced = alive.find((p) => p.silencedSkillRound === session.round || p.silencedVoteRound === session.round);
      if (silenced) return { type: "neville_awaken", targetId: silenced.id };
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "neville_awaken", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "mcgonagall") {
      const pool = alive.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "mcgonagall_shield", targetId: pick(pool.length ? pool : alive).id };
    }

    if (player.roleId === "fleur") {
      const evilSuspect = others.find((p) => aiIntel.confirmedEvilIds.includes(p.id) || p.ratEscaped);
      if (evilSuspect) return { type: "fleur_sword", targetId: evilSuspect.id };
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "escort", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "decoy") {
      if (!player.decoySealUsed && session.stage >= 2) {
        const evilSuspect = others.find((p) => aiIntel.confirmedEvilIds.includes(p.id) || p.ratEscaped);
        if (evilSuspect) return { type: "decoy_seal", targetId: evilSuspect.id };
      }
      const pool = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
      return { type: "escort", targetId: pick(pool.length ? pool : others).id };
    }

    if (player.roleId === "draco") {
      if (!player.dracoPledged && session.round >= 2) {
        const aliveAll = alivePlayers(session);
        const evN = aliveAll.filter((p) => p.faction === "4T").length;
        const nonEvN = aliveAll.length - evN;
        const pick4t = nonEvN - evN >= 4 ? Math.random() < 0.55 : Math.random() < 0.32;
        return { type: pick4t ? "draco_pledge_4t" : "draco_pledge_hph", targetId: null };
      }
      if (player.dracoPledged) {
        if (player.faction === "4T") {
          return non4tAlive.length ? { type: "kill_vote", targetId: pick(non4tAlive).id } : { type: "pass", targetId: null };
        }
        const safeOthers = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
        return { type: "escort", targetId: pick(safeOthers.length ? safeOthers : others).id };
      }
      return { type: "pass", targetId: null };
    }

    if (player.roleId === "umbridge") {
      return { type: "umbridge_decree", targetId: pick(others).id };
    }

    if (player.roleId === "jester") {
      return { type: "pass", targetId: null };
    }

    // Harry, Ron, Moody, Mundungus, Tonks (or Fenrir-converted passive)
    if (player.faction === "4T") {
      return non4tAlive.length ? { type: "kill_vote", targetId: pick(non4tAlive).id } : { type: "pass", targetId: null };
    }
    const safeOthers = others.filter((p) => !aiIntel.confirmedEvilIds.includes(p.id));
    return { type: "escort", targetId: pick(safeOthers.length ? safeOthers : others).id };
  }

  /* ==========================================================================
     NIGHT ACTION VALIDATOR
     ========================================================================== */
  function validateNightAction(session, actor, act) {
    if (!actor || !actor.alive) return { ok: false, reason: "dead_actor" };
    if (!act || !act.type) return { ok: false, reason: "missing_action" };
    if (actor.silencedSkillRound === session.round && !isImmuneToSilence(actor)) {
      return act.type === "pass" || act.type === "silenced" ? { ok: true } : { ok: false, reason: "silenced" };
    }

    const t = act.type;
    if (t === "pass" || t === "silenced" || t === "locked") return { ok: true };
    if (t === "abstain_kill") {
      return actor.faction === "4T" ? { ok: true } : { ok: false, reason: "wrong_faction" };
    }
    if (t === "kingsley_rescue") {
      return actor.roleId === "kingsley" && actor.faction === "HPH" ? { ok: true } : { ok: false, reason: "role_disallowed" };
    }
    if (t === "george_powder") {
      if (actor.roleId !== "george") return { ok: false, reason: "role_disallowed" };
      if (actor.georgeLastPowderRound === session.round - 1) return { ok: false, reason: "cooldown" };
      return { ok: true };
    }
    if (t === "draco_pledge_hph" || t === "draco_pledge_4t") {
      if (actor.roleId !== "draco" || actor.dracoPledged || actor.bittenByFenrir) return { ok: false, reason: "already_pledged" };
      if (session.round < 2) return { ok: false, reason: "night1_locked" };
      return { ok: true };
    }

    const allowed =
      (t === "escort" && actor.faction === "HPH") ||
      (t === "hermione_scan" && actor.roleId === "hermione") ||
      (t === "arthur_scan" && actor.roleId === "arthur") ||
      (t === "dumbledore_protect" && actor.roleId === "dumbledore") ||
      (t === "snape_guard" && actor.roleId === "snape") ||
      (t === "hagrid_escort" && actor.roleId === "hagrid") ||
      (t === "lupin_revive" && actor.roleId === "lupin" && !actor.lupinPotionUsed) ||
      (t === "fred_candy" && actor.roleId === "fred") ||
      (t === "bill_cleanse" && actor.roleId === "bill") ||
      (t === "fleur_sword" && actor.roleId === "fleur") ||
      (t === "mcgonagall_shield" && actor.roleId === "mcgonagall") ||
      (t === "neville_awaken" && actor.roleId === "neville") ||
      (t === "umbridge_decree" && actor.roleId === "umbridge") ||
      (t === "decoy_seal" && actor.roleId === "decoy" && !actor.decoySealUsed) ||
      (t === "kill" && actor.roleId === "voldemort" && session.flags.luciusLockRound !== session.round) ||
      (t === "kill_vote" && actor.faction === "4T" && actor.roleId !== "voldemort") ||
      (t === "lucius_spy" && actor.roleId === "lucius") ||
      (t === "pettigrew_sniff" && actor.roleId === "pettigrew") ||
      (t === "fenrir_bite" && actor.roleId === "fenrir" && !actor.fenrirBiteUsed);

    if (!allowed) return { ok: false, reason: "role_disallowed" };

    const target = act.targetId ? getPlayer(session, act.targetId) : null;
    if (!target) return { ok: false, reason: "invalid_target" };

    if (t === "lupin_revive") {
      return !target.alive ? { ok: true } : { ok: false, reason: "target_not_dead" };
    }

    if (!target.alive) return { ok: false, reason: "invalid_target" };
    const allowSelf = t === "dumbledore_protect" || t === "bill_cleanse" || t === "neville_awaken" || t === "mcgonagall_shield";
    if (!allowSelf && target.id === actor.id) return { ok: false, reason: "self_target" };
    if (t === "dumbledore_protect" && target.id === actor.lastProtectedTargetId) {
      return { ok: false, reason: "consecutive_protect" };
    }

    if ((t === "kill" || t === "kill_vote" || t === "lucius_spy" || t === "pettigrew_sniff") && target.faction === "4T") {
      return { ok: false, reason: "friendly_fire_4t" };
    }
    if (t === "fenrir_bite") {
      if (session.round < 2) return { ok: false, reason: "night1_locked" };
      if (target.faction === "4T" || target.roleId === "harry") return { ok: false, reason: "invalid_bite_target" };
    }

    if (t === "kill" && isDoubleKillNight(session) && act.secondTargetId) {
      const sec = getPlayer(session, act.secondTargetId);
      if (!sec || !sec.alive || sec.faction === "4T" || sec.id === target.id) {
        return { ok: false, reason: "invalid_second_target" };
      }
    }

    return { ok: true };
  }

  /* ==========================================================================
     MOD HPVN CHAOS EVENT ROLL
     ========================================================================== */
  function rollChaosEvent(session, reportLines) {
    if (!session.chaosEventsEnabled) return null;
    const r = Math.random();
    let acc = 0;
    let ev = CHAOS_EVENTS[0];
    for (let i = 0; i < CHAOS_EVENTS.length; i++) {
      acc += CHAOS_EVENTS[i].prob;
      if (r < acc) { ev = CHAOS_EVENTS[i]; break; }
    }
    session.flags.chaosShieldTargetId = null;
    session.flags.chaosEventLast = ev.name;
    const alive = alivePlayers(session);
    if (!alive.length || ev.effect === "NONE") return ev;
    const picked = pick(alive);
    if (ev.effect === "SHIELD") {
      session.flags.chaosShieldTargetId = picked.id;
      reportLines.push(`🎲 BIẾN CỐ BẦU TRỜI · ${ev.name}: Ánh sáng bạc hộ mệnh che chở ${picked.name} đêm nay!`);
    } else if (ev.effect === "SILENCE") {
      if (applyVoteSilence(picked, session.round)) {
        reportLines.push(`🎲 BIẾN CỐ BẦU TRỜI · ${ev.name}: ${picked.name} tạm mất quyền bỏ phiếu Ngày ${session.round}!`);
      } else {
        reportLines.push(`🎲 BIẾN CỐ BẦU TRỜI · ${ev.name}: Nhắm vào ${picked.name} (Kingsley) nhưng vô hiệu!`);
      }
    } else if (ev.effect === "INFO") {
      reportLines.push(`🎲 BIẾN CỐ BẦU TRỜI · ${ev.name}: Một điềm báo thoáng qua trên tầng mây quanh ${picked.name}...`);
    }
    return ev;
  }

  /* ==========================================================================
     NIGHT RESOLUTION (WITH PAUSE/RESUME INTERRUPTS: MUNDUNGUS & TONKS)
     ========================================================================== */
  function buildTonksCandidates(session, tonksId) {
    const deadOthers = session.players.filter(
      (p) => !p.alive && p.id !== tonksId && p.roleId !== "harry" && p.roleId !== "voldemort" && p.roleId !== "tonks"
    );
    if (deadOthers.length) return deadOthers.map((p) => p.id);
    const tonks = getPlayer(session, tonksId);
    const aliveNonKey = session.players.filter(
      (p) => p.alive && p.id !== tonksId && p.roleId !== "harry" && p.roleId !== "voldemort" && p.roleId !== "tonks"
    );
    if (tonks) {
      const sameFaction = aliveNonKey.filter((p) => p.faction === tonks.faction);
      if (sameFaction.length) return sameFaction.map((p) => p.id);
    }
    return aliveNonKey.map((p) => p.id);
  }

  function applyTonksMorph(session, tonks, donorPlayer, reportLines) {
    if (!tonks || !donorPlayer) return;
    const newRoleId = donorPlayer.roleId;
    const newSpec = ROLES[newRoleId] || ROLES.decoy;
    tonks.roleId = newSpec.id;
    tonks.faction = tonks.bittenByFenrir ? "4T" : newSpec.faction;
    tonks.alive = true;
    tonks.hp = newSpec.maxHp;
    tonks.maxHp = newSpec.maxHp;
    tonks.revealedRole = false;
    tonks.moodyUsed = false;
    tonks.lupinPotionUsed = false;
    tonks.fenrirBiteUsed = false;
    tonks.mundungusSwapUsed = false;
    tonks.decoySealUsed = false;
    tonks.dracoPledged = newSpec.id === "draco" ? Boolean(tonks.bittenByFenrir) : false;
    reportLines.push(
      `✨ BIẾN HÌNH KẾ THỪA! ${tonks.name} (Nymphadora Tonks) kịp biến hình trước khoảnh khắc tử thương, kế thừa vai trò từ ${donorPlayer.name} để tiếp tục chiến đấu!`
    );
  }

  function applyMundungusSwapVictim(session, mundungus, swapTarget, st, ctx) {
    mundungus.mundungusSwapUsed = true;
    mundungus.hp = Math.max(1, mundungus.maxHp || 1);
    if (!swapTarget || !swapTarget.alive || swapTarget.id === mundungus.id) return;
    if (swapTarget.roleId === "harry" && !session.flags.goldenFlameUsed) {
      session.flags.goldenFlameUsed = true;
      st.layerEvents.push("GOLDEN_FLAME");
      st.reportLines.push(
        `🎒 ĐỘN THỔ THẾ MẠNG! ${mundungus.name} (Mundungus) lôi ${swapTarget.name} ra chắn đòn nhưng ⚡ TIA LỬA VÀNG bùng nổ cứu sống Harry Potter!`
      );
      st.headlineFx = { type: "golden_flame", label: "⚡ LỬA VÀNG!", tone: "golden_flame" };
      queueSfx(session, "golden_flame");
      return;
    }
    if (swapTarget.hp > 1) {
      swapTarget.hp = Math.max(1, swapTarget.hp - 1);
      st.layerEvents.push("MUNDUNGUS_SWAP_HP");
      st.reportLines.push(
        `🎒 ĐỘN THỔ THẾ MẠNG! ${mundungus.name} (Mundungus) lôi ${swapTarget.name} ra chắn đòn — ${swapTarget.name} bị thương nặng (còn ${swapTarget.hp} ❤️ HP)!`
      );
      st.headlineFx = { type: "escort", label: "🎒 THẾ MẠNG (1❤️)!", tone: "escort" };
      queueSfx(session, "escort");
      return;
    }
    killPlayer(swapTarget, "Bị Mundungus lôi chết thay Đêm " + session.round, session.round, session, st.reportLines, true);
    st.deathsThisNight.push(swapTarget.id);
    st.layerEvents.push("MUNDUNGUS_SWAP");
    st.reportLines.push(`🎒 ĐỘN THỔ THẾ MẠNG! ${mundungus.name} (Mundungus) đã lôi ${swapTarget.name} ra chết thay giữa màn mây!`);
    st.headlineFx = { type: "kill", label: "🎒 THẾ MẠNG!", tone: "kill" };
    queueSfx(session, "kill");
  }

  function finishNightResolution(session, st, ctx) {
    const {
      reportLines,
      layerEvents,
      deathsThisNight,
      pendingKillQueue,
      cleanseTargets,
      umbridgeTargets,
      fredTargets,
      killTargets,
    } = st;
    const kingsleyActiveIds = Array.isArray(st.kingsleyActiveIds)
      ? st.kingsleyActiveIds
      : st.isKingsleyActive
        ? session.players.filter((p) => p.roleId === "kingsley" && p.faction === "HPH" && p.alive).map((p) => p.id)
        : [];
    const lupinReviveList = Array.isArray(st.lupinRevives)
      ? st.lupinRevives
      : st.lupinReviveTargetId && st.lupinActorId
        ? [{ actorId: st.lupinActorId, targetId: st.lupinReviveTargetId }]
        : [];
    const fleurList = Array.isArray(st.fleurActions)
      ? st.fleurActions
      : st.fleurAction
        ? [st.fleurAction]
        : [];
    const fenrirList = Array.isArray(st.fenrirActions)
      ? st.fenrirActions
      : st.fenrirAction
        ? [st.fenrirAction]
        : [];
    const snapeEntries = Array.isArray(st.snapeGuardEntries)
      ? st.snapeGuardEntries
      : st.snapeGuardTargetId
        ? [{ actorId: null, targetId: st.snapeGuardTargetId }]
        : [];
    let headlineFx = st.headlineFx;

    // Continue any remaining killQueue items after interrupt resolution
    while (pendingKillQueue && pendingKillQueue.length > 0) {
      const item = pendingKillQueue.shift();
      const victim = getPlayer(session, item.victimId);
      if (!victim || !victim.alive) continue;
      if (processSingleNightVictim(session, victim, item.source, st, ctx)) {
        // Paused for human interrupt!
        return true;
      }
      headlineFx = st.headlineFx;
    }

    // Check if an interrupt paused during direct kills
    if (session.pendingInterrupt) return true;

    // Apply Fred Candy & Umbridge Decree (can be cleansed same night by Bill/Neville!)
    const cleansedIds = new Set(cleanseTargets.map((c) => c.targetId));
    for (let i = 0; i < fredTargets.length; i++) {
      const ft = getPlayer(session, fredTargets[i]);
      if (ft && ft.alive && !cleansedIds.has(ft.id)) {
        applyVoteSilence(ft, session.round);
      }
    }
    for (let i = 0; i < umbridgeTargets.length; i++) {
      const ut = getPlayer(session, umbridgeTargets[i].targetId);
      const uActor = getPlayer(session, umbridgeTargets[i].actorId);
      if (uActor && uActor.alive && ut && ut.alive && !cleansedIds.has(ut.id)) {
        if (applyVoteSilence(ut, session.round)) {
          uActor.umbridgeDecreeCount = (uActor.umbridgeDecreeCount || 0) + 1;
          reportLines.push(`📜 SẮC LỆNH GIÁO DỤC! Dolores Umbridge tước quyền biểu quyết Ngày ${session.round} của ${ut.name}!`);
        }
      }
    }

    // Bill & Neville cleanse silences (note: clears silences active during this night/day)
    for (let i = 0; i < cleanseTargets.length; i++) {
      const ct = getPlayer(session, cleanseTargets[i].targetId);
      const cName = cleanseTargets[i].kind === "neville" ? "Neville Longbottom (Thanh Gươm)" : "Bill Weasley (Phá Bùa)";
      if (ct && ct.alive) {
        const hadSilence = ct.silencedSkillRound >= session.round || ct.silencedVoteRound >= session.round;
        ct.silencedSkillRound = 0;
        ct.silencedVoteRound = 0;
        if (hadSilence) {
          reportLines.push(`🔑 ${cName} đã giải sạch bùa phong ấn & kẹo ngất xỉu cho ${ct.name}!`);
        }
      }
    }

    // Snape stray Sectumsempra collateral (multi-actor safe; ONLY if target NOT in killTargets, immune: Kingsley)
    const strayDone = new Set();
    for (let i = 0; i < snapeEntries.length; i++) {
      const sTargetId = snapeEntries[i].targetId;
      if (!sTargetId || killTargets.includes(sTargetId) || strayDone.has(sTargetId)) continue;
      strayDone.add(sTargetId);
      const strayTarget = getPlayer(session, sTargetId);
      if (strayTarget && strayTarget.alive && !cleansedIds.has(strayTarget.id)) {
        if (applySkillSilence(strayTarget, session.round + 1)) {
          layerEvents.push("SNAPE_STRAY_SILENCE");
          reportLines.push(
            `🧪 BÙA LẠC SECTUMSEMPRA! Mục tiêu không bị tập kích — nhát chém lạc sượt qua ${strayTarget.name}, phong ấn kỹ năng vòng tới!`
          );
          st.headlineFx = { type: "sectumsempra", label: "🧪 BÙA LẠC!", tone: "sectumsempra" };
          queueSfx(session, "sectumsempra");
        }
      }
    }

    // Fleur Delacour — Lưỡi Kiếm Gryffindor (multi-actor safe, faction-aware if converted by Fenrir)
    for (let i = 0; i < fleurList.length; i++) {
      const fa = fleurList[i];
      if (!fa || !fa.actorId || !fa.targetId) continue;
      const fleur = getPlayer(session, fa.actorId);
      const fTarget = getPlayer(session, fa.targetId);
      if (fleur && fleur.alive && fTarget) {
        const isCorrectEnemy =
          fleur.faction === "4T" ? fTarget.faction !== "4T" : fTarget.faction === "4T";
        if (isCorrectEnemy) {
          if (fTarget.alive) {
            killPlayer(fTarget, "Lưỡi Kiếm Gryffindor Đêm " + session.round, session.round, session, reportLines, true);
            deathsThisNight.push(fTarget.id);
            reportLines.push(`⚔️ KIẾM GRYFFINDOR! ${fleur.name} chém hạ tức thì ${fTarget.name} (${ROLES[fTarget.roleId].icon} ${ROLES[fTarget.roleId].name})!`);
            st.headlineFx = { type: "golden_flame", label: "⚔️ CHÉM TRÚNG ĐỊCH!", tone: "win" };
            queueSfx(session, "golden_flame");
          }
        } else {
          killPlayer(fleur, "Chém nhầm đồng minh Đêm " + session.round, session.round, session, reportLines, true);
          deathsThisNight.push(fleur.id);
          reportLines.push(`💔 THẢM KỊCH KIẾM GRYFFINDOR! ${fleur.name} chém nhầm ${fTarget.name} (${factionLabel(fTarget.faction)}) và tự vẫn vì ân hận!`);
          st.headlineFx = { type: "kill", label: "💀 FLEUR NGÃ!", tone: "kill" };
          queueSfx(session, "kill");
        }
      }
    }

    // Fenrir Greyback — 1-time Bite Conversion (Night 2+, blocked by Peru Powder & Dumbledore/McGonagall/Neville shields!)
    for (let i = 0; i < fenrirList.length; i++) {
      const fn = fenrirList[i];
      if (!fn || !fn.actorId || !fn.targetId) continue;
      const fenrir = getPlayer(session, fn.actorId);
      const bTarget = getPlayer(session, fn.targetId);
      const peruBlockedBite = session.flags.peruDarknessRound === session.round;
      const shieldedBite =
        (st.dumbledoreShieldTargets || []).includes(bTarget && bTarget.id) ||
        (st.mcgonagallShieldTargets || []).includes(bTarget && bTarget.id) ||
        cleansedIds.has(bTarget && bTarget.id);
      if (
        !peruBlockedBite &&
        !shieldedBite &&
        session.round >= 2 &&
        fenrir &&
        fenrir.alive &&
        !fenrir.fenrirBiteUsed &&
        bTarget &&
        bTarget.alive &&
        bTarget.faction !== "4T" &&
        bTarget.roleId !== "harry"
      ) {
        fenrir.fenrirBiteUsed = true;
        bTarget.faction = "4T";
        bTarget.bittenByFenrir = true;
        if (bTarget.roleId === "draco") bTarget.dracoPledged = true;
        const biteMsg = `🐺 Đêm ${session.round} · Fenrir đã cắn chuyển hóa ${bTarget.name} sang phe 4T (giữ nguyên kỹ năng cũ)!`;
        bTarget.knownIntel.push("🐺 Bạn đã bị Fenrir Greyback cắn chuyển hóa sang PHE TỬ THẦN THỰC TỬ! Giữ nguyên kỹ năng cũ và phối hợp cùng đồng minh 4T!");
        if (session.flags.evilIntel && Array.isArray(session.flags.evilIntel.sharedLogs)) {
          session.flags.evilIntel.sharedLogs.push(biteMsg);
        }
        reportLines.push(`🐺 HÚ TRĂNG MÁU! Một tiếng gầm ma sói vang vọng giữa màn mây — có kẻ đã bị nhiễm hắc ám!`);
        st.headlineFx = { type: "sectumsempra", label: "🐺 MA SÓI!", tone: "sectumsempra" };
      }
    }

    // Kingsley 100% Rescue for 1 fallen HPH ally per active HPH Kingsley (1-night recharge after ally rescue)
    for (let ki = 0; ki < kingsleyActiveIds.length; ki++) {
      const kingsley = getPlayer(session, kingsleyActiveIds[ki]);
      if (!kingsley || kingsley.roleId !== "kingsley" || kingsley.faction !== "HPH") continue;
      if (kingsley.kingsleyLastRescueRound === session.round - 1) continue;
      const fallenHphIds = deathsThisNight.filter((id) => {
        const p = getPlayer(session, id);
        return p && !p.alive && p.faction === "HPH";
      });
      if (fallenHphIds.length > 0) {
        const rescuedId = fallenHphIds.includes(kingsley.id) ? kingsley.id : fallenHphIds[0];
        const rescued = getPlayer(session, rescuedId);
        if (rescued) {
          rescued.alive = true;
          rescued.hp = rescued.maxHp;
          rescued.revealedRole = false;
          rescued.diedCause = "";
          rescued.diedRound = 0;
          const idx = deathsThisNight.indexOf(rescuedId);
          if (idx >= 0) deathsThisNight.splice(idx, 1);
          kingsley.kingsleyLastRescueRound = session.round;
          reportLines.push(`🛡️ ỨNG CỨU 100%! Thần Sáng Kingsley Shacklebolt kịp tung bùa hộ mệnh giải cứu ${rescued.name} thoát chết trong gang tấc!`);
          st.headlineFx = { type: "escort", label: "🛡️ KINGSLEY CỨU!", tone: "escort" };
        }
      }
    }

    // Lupin 1-time Night Resurrection Potion (multi-actor safe; interrupted if Lupin died this night)
    for (let li = 0; li < lupinReviveList.length; li++) {
      const lr = lupinReviveList[li];
      if (!lr || !lr.actorId || !lr.targetId) continue;
      const lupin = getPlayer(session, lr.actorId);
      const revTarget = getPlayer(session, lr.targetId);
      if (lupin && lupin.alive && !lupin.lupinPotionUsed && revTarget && !revTarget.alive) {
        lupin.lupinPotionUsed = true;
        revTarget.alive = true;
        revTarget.hp = revTarget.maxHp;
        revTarget.revealedRole = false;
        revTarget.diedCause = "";
        revTarget.diedRound = 0;
        const idx = deathsThisNight.indexOf(revTarget.id);
        if (idx >= 0) deathsThisNight.splice(idx, 1);
        reportLines.push(`🌕 PHÉP MÀU LUPIN! Remus Lupin đã âm thầm dùng Thuốc Hồi Sinh cứu sống ${revTarget.name} trở lại bầu trời!`);
        st.headlineFx = { type: "golden_flame", label: "🌕 HỒI SINH!", tone: "win" };
        queueSfx(session, "golden_flame");
      }
    }

    // Deferred Bill Death Reveal — ONLY fires if Bill is truly DEAD after Kingsley rescue & Lupin revive!
    for (let i = 0; i < deathsThisNight.length; i++) {
      const deadP = getPlayer(session, deathsThisNight[i]);
      if (deadP && !deadP.alive) {
        triggerBillDeathReveal(session, deadP, reportLines);
      }
    }

    if (!reportLines.length) {
      reportLines.push(`🌅 Bình minh lên trên Chặng ${session.stage} — toàn bộ phi đội bình an vô sự qua đêm!`);
    }

    headlineFx = st.headlineFx;
    const stageMeta = getStageMeta(session, session.stage);
    session.nightLog.push({
      round: session.round,
      stage: session.stage,
      stageName: stageMeta.name,
      killTargets: killTargets.slice(),
      deaths: deathsThisNight.slice(),
      layerEvents,
      lines: reportLines.slice(),
    });
    recordMatchEvent(session, `🌙 Đêm ${session.round} · Chặng ${session.stage} (${stageMeta.name})`, reportLines);

    session.fx = headlineFx || { type: "spell", label: "🌅 RẠNG SÁNG ĐÊM " + session.round, tone: "escort" };
    queueSfx(session, "spell");

    pushBubble(
      session,
      {
        kind: "dawn",
        author: `🌅 Báo Cáo Rạng Sáng · Chặng ${session.stage}/${session.totalStages}`,
        icon: "🌅",
        fxLabel: headlineFx ? headlineFx.label : "BÌNH AN",
        fxTone: headlineFx ? headlineFx.tone : "escort",
        lines: reportLines,
      },
      ctx
    );

    const winRes = evaluateWinCondition(session);
    if (winRes) {
      finalizeGame(session, winRes.winner, winRes.reason, ctx);
      return true;
    }

    // Enter DAY phase
    session.phase = "day";
    session.votes = {};
    session.ghostVotes = {};
    ensureValidSelectedTarget(session);
    generateAiDayDebate(session, ctx);
    maybeTriggerAiMoodyDayShot(session, ctx);
    return true;
  }

  function processSingleNightVictim(session, victim, source, st, ctx) {
    const {
      reportLines,
      layerEvents,
      deathsThisNight,
      chaosShieldTargetId,
      escortsByTarget,
    } = st;

    const dumbledoreTargets = Array.isArray(st.dumbledoreShieldTargets)
      ? st.dumbledoreShieldTargets
      : st.dumbledoreShieldTargetId
        ? [st.dumbledoreShieldTargetId]
        : [];
    const snapeEntries = Array.isArray(st.snapeGuardEntries)
      ? st.snapeGuardEntries
      : st.snapeGuardTargetId
        ? [{ actorId: null, targetId: st.snapeGuardTargetId }]
        : [];
    const mcgonagallTargets = Array.isArray(st.mcgonagallShieldTargets)
      ? st.mcgonagallShieldTargets
      : st.mcgonagallShieldTargetId
        ? [st.mcgonagallShieldTargetId]
        : [];
    const kingsleyActiveIds = Array.isArray(st.kingsleyActiveIds)
      ? st.kingsleyActiveIds
      : st.isKingsleyActive
        ? session.players.filter((p) => p.roleId === "kingsley" && p.faction === "HPH" && p.alive).map((p) => p.id)
        : [];
    const hagridEntries = Array.isArray(st.hagridEscorts)
      ? st.hagridEscorts
      : st.hagridEscortTargetId && st.hagridActorId
        ? [{ actorId: st.hagridActorId, targetId: st.hagridEscortTargetId }]
        : [];

    if (dumbledoreTargets.includes(victim.id)) {
      layerEvents.push("DUMBLEDORE_SHIELD");
      reportLines.push(`🧙 KHIÊN PROTEGO! Vầng sáng bạc cổ đại che chở ${victim.name} — tia chớp lục tan vỡ vô hại!`);
      if (!st.headlineFx) st.headlineFx = { type: "escort", label: "🧙 PROTEGO!", tone: "escort" };
      queueSfx(session, "escort");
      return false;
    }

    if (snapeEntries.some((e) => e.targetId === victim.id)) {
      layerEvents.push("SNAPE_INTERCEPT");
      reportLines.push(`🧪 SECTUMSEMPRA! Nhát chém vô hình xé nát đòn ám sát giữa trời đêm, cứu sống ${victim.name}!`);
      st.headlineFx = { type: "sectumsempra", label: "🧪 SECTUMSEMPRA!", tone: "sectumsempra" };
      queueSfx(session, "sectumsempra");
      return false;
    }

    if (mcgonagallTargets.includes(victim.id)) {
      layerEvents.push("MCGONAGALL_SHIELD");
      reportLines.push(`🐈 HÓA MÈO BỌC LÓT! Giáo sư McGonagall đã đánh lạc hướng đòn ám sát, cứu sống ${victim.name}!`);
      if (!st.headlineFx) st.headlineFx = { type: "escort", label: "🐈 BỌC LÓT!", tone: "escort" };
      queueSfx(session, "escort");
      return false;
    }

    if (chaosShieldTargetId && chaosShieldTargetId === victim.id) {
      layerEvents.push("CHAOS_SHIELD");
      reportLines.push(`🎲 KHIÊN ÁNH SÁNG (Chaos)! Bùa hộ mệnh ngẫu nhiên đã cứu sống ${victim.name}!`);
      if (!st.headlineFx) st.headlineFx = { type: "escort", label: "🎲 HỘ MỆNH!", tone: "escort" };
      return false;
    }

    // Kingsley 100% self-counter when active (multi-actor safe)
    if (victim.roleId === "kingsley" && kingsleyActiveIds.includes(victim.id)) {
      layerEvents.push("KINGSLEY_SELF_BLOCK");
      reportLines.push(`🛡️ THẦN SÁNG PHẢN ĐÒN! Kingsley Shacklebolt đang trong thế trận Ứng Cứu, đánh bạt 100% đòn ám sát trực diện!`);
      st.headlineFx = { type: "escort", label: "🛡️ PHẢN ĐÒN!", tone: "escort" };
      queueSfx(session, "escort");
      return false;
    }

    const activeHagridEntry = hagridEntries.find((e) => {
      if (e.targetId !== victim.id) return false;
      const h = getPlayer(session, e.actorId);
      return Boolean(h && h.alive);
    });
    const hagrid = activeHagridEntry ? getPlayer(session, activeHagridEntry.actorId) : null;
    const hagridProtecting = Boolean(hagrid && hagrid.alive);
    const regularEscorts = (escortsByTarget[victim.id] || [])
      .map((id) => getPlayer(session, id))
      .filter((p) => p && p.alive);

    // Stage 1-2 Escort Evade (resolves BEFORE Golden Flame & Hagrid HP!)
    if (session.stage <= 2 && (hagridProtecting || regularEscorts.length > 0)) {
      layerEvents.push("ESCORT_EVADE");
      reportLines.push(`🛡️ HỘ TỐNG NÉ ĐÒN! Nhờ đồng đội bay sát cánh ở Chặng ${session.stage}, ${victim.name} né gọn đòn ám sát — 0 thương vong!`);
      if (!st.headlineFx) st.headlineFx = { type: "escort", label: "🛡️ HỘ TỐNG!", tone: "escort" };
      queueSfx(session, "escort");
      return false;
    }

    // Golden Flame (Harry 1-time auto-save; does NOT silence Voldemort)
    if (victim.roleId === "harry" && !session.flags.goldenFlameUsed) {
      session.flags.goldenFlameUsed = true;
      layerEvents.push("GOLDEN_FLAME");
      const byVoldy = source === "voldemort";
      reportLines.push(
        byVoldy
          ? "⚡ TIA LỬA VÀNG BÙNG NỔ! Đũa phép lông phượng hoàng của Harry Potter tự động thiêu rụi đòn chí mạng của Voldemort và cứu sống Harry! (Không câm lặng Voldemort)"
          : "⚡ TIA LỬA VÀNG BÙNG NỔ! Đũa phép lông phượng hoàng của Harry Potter tự động thiêu rụi đòn ám sát Hắc Ám của Tử Thần Thực Tử và cứu sống Harry!"
      );
      st.headlineFx = { type: "golden_flame", label: "⚡ LỬA VÀNG!", tone: "golden_flame" };
      queueSfx(session, "golden_flame");
      return false;
    }

    // Hagrid Mô-tô Bảo Kê (Stage 3+, 2 HP)
    if (hagridProtecting) {
      layerEvents.push("HAGRID_ESCORT");
      hagrid.hp = Math.max(0, hagrid.hp - 1);
      if (hagrid.hp > 0) {
        reportLines.push(`🏍️ MÔ-TÔ BẢO KÊ! ${hagrid.name} hứng đòn thay ${victim.name} — bị thương nặng (còn 1 ❤️ HP)!`);
        if (!st.headlineFx) st.headlineFx = { type: "escort", label: "🏍️ BẢO KÊ (1❤️)!", tone: "escort" };
        queueSfx(session, "escort");
      } else {
        killPlayer(hagrid, "Bảo kê hy sinh Đêm " + session.round, session.round, session, reportLines, true);
        deathsThisNight.push(hagrid.id);
        reportLines.push(`🏍️ HY SINH ANH DŨNG! ${hagrid.name} (Rubeus Hagrid) hứng trọn đòn cuối để cứu ${victim.name}!`);
        st.headlineFx = { type: "kill", label: "💀 HAGRID NGÃ!", tone: "kill" };
        queueSfx(session, "kill");
      }
      return false;
    }

    // Regular Bay Hộ Tống Sacrifice (Stage 3+)
    if (regularEscorts.length > 0) {
      layerEvents.push("ESCORT_SACRIFICE");
      const sac = regularEscorts.find((e) => e.roleId !== "harry") || regularEscorts[0];
      killPlayer(sac, "Hộ tống hy sinh Đêm " + session.round, session.round, session, reportLines, true);
      deathsThisNight.push(sac.id);
      reportLines.push(`🛡️ HỘ TỐNG HY SINH! Ở Chặng ${session.stage}, ${sac.name} (${ROLES[sac.roleId].icon} ${ROLES[sac.roleId].name}) chắn đòn chí mạng cứu ${victim.name}!`);
      st.headlineFx = { type: "kill", label: "💀 HỘ TỐNG NGÃ!", tone: "kill" };
      queueSfx(session, "kill");
      return false;
    }

    // Ron Weasley Khiên Sinh Mệnh (ONLY when Ron is still HPH faction!)
    const ron = session.players.find((p) => p.roleId === "ron" && p.alive && p.faction === "HPH");
    if (victim.roleId === "harry" && ron && ron.id !== victim.id) {
      layerEvents.push("RON_SACRIFICE");
      killPlayer(ron, "Xả thân cứu Harry Đêm " + session.round, session.round, session, reportLines, true);
      deathsThisNight.push(ron.id);
      reportLines.push(`🧡 KHIÊN SINH MỆNH! ${ron.name} (Ron Weasley) lao chổi ra đỡ trọn lời nguyền chí mạng chết thay cho Harry Potter!`);
      st.headlineFx = { type: "kill", label: "🧡 RON XẢ THÂN!", tone: "kill" };
      queueSfx(session, "kill");
      return false;
    }

    // Direct Hit (respecting Hagrid 2 HP) — DO NOT drop HP to 0 before Mundungus/Tonks intercept!
    if (victim.hp > 1) {
      victim.hp = Math.max(1, victim.hp - 1);
      layerEvents.push("HAGRID_SURVIVED_DIRECT");
      reportLines.push(`🏍️ THỂ LỰC KHỔNG LỒ! ${victim.name} trúng tia chớp lục trực diện nhưng vẫn bám chặt tay lái (còn ${victim.hp} ❤️ HP)!`);
      if (!st.headlineFx) st.headlineFx = { type: "escort", label: "❤️ SÓT LẠI!", tone: "escort" };
      queueSfx(session, "escort");
      return false;
    }

    // Mundungus Fletcher 1-time Emergency Swap Interrupt (keeps alive HP >= 1!)
    if (victim.roleId === "mundungus" && !victim.mundungusSwapUsed) {
      const cands = alivePlayers(session).filter((p) => p.id !== victim.id);
      if (cands.length > 0) {
        victim.hp = Math.max(1, victim.maxHp || 1);
        if (victim.isHuman) {
          session.pendingInterrupt = {
            type: "MUNDUNGUS_SWAP",
            playerId: victim.id,
            origin: "night",
            reason: "🎒 Bạn bị ám sát chí mạng! Chọn 1 người chơi còn sống để Độn Thổ chết thay mình (1 lần duy nhất)!",
            candidates: cands.map((p) => p.id),
            deferredState: st,
          };
          session.fx = { type: "kill", label: "🎒 CHỌN THẾ MẠNG!", tone: "kill" };
          return true;
        }
        const aiIntelSwap = session.flags.aiIntel || { confirmedGoodIds: [] };
        const nonKeyCands = cands.filter((p) => p.roleId !== "harry" && p.roleId !== "voldemort");
        const bestCands = nonKeyCands.filter((p) => !(aiIntelSwap.confirmedGoodIds || []).includes(p.id));
        const swapTarget = pick(bestCands.length ? bestCands : nonKeyCands.length ? nonKeyCands : cands);
        applyMundungusSwapVictim(session, victim, swapTarget, st, ctx);
        return false;
      }
    }

    // Nymphadora Tonks Morph Interrupt (keeps alive HP >= 1!)
    if (victim.roleId === "tonks") {
      const cands = buildTonksCandidates(session, victim.id);
      if (cands.length > 0) {
        victim.hp = Math.max(1, victim.maxHp || 1);
        if (victim.isHuman) {
          session.pendingInterrupt = {
            type: "TONKS_MORPH",
            playerId: victim.id,
            origin: "night",
            reason: "✨ Bạn trúng đòn tử thương! Chọn 1 phù thủy để biến hình kế thừa vai trò & tiếp tục chiến đấu!",
            candidates: cands,
            deferredState: st,
          };
          session.fx = { type: "sectumsempra", label: "✨ CHỌN BIẾN HÌNH!", tone: "sectumsempra" };
          return true;
        }
        const donor = getPlayer(session, pick(cands));
        layerEvents.push("TONKS_MORPH");
        applyTonksMorph(session, victim, donor, reportLines);
        st.headlineFx = { type: "sectumsempra", label: "✨ TONKS BIẾN HÌNH!", tone: "sectumsempra" };
        return false;
      }
    }

    layerEvents.push("DIRECT_KILL");
    killPlayer(victim, "Ám sát Đêm " + session.round, session.round, session, reportLines, true);
    deathsThisNight.push(victim.id);
    reportLines.push(`💀 NGÃ XUỐNG GIỮA ĐÊM! ${victim.name} (${ROLES[victim.roleId].icon} ${ROLES[victim.roleId].name}) đã bị Tử Thần Thực Tử hạ sát!`);
    st.headlineFx = { type: "kill", label: "💀 NGÃ!", tone: "kill" };
    queueSfx(session, "kill");
    return false;
  }

  function resolveNight(session, humanAction, ctx) {
    if (!session || session.phase !== "night" || session.pendingInterrupt) return false;

    const actions = {};
    const my = getPlayer(session, session.myId);

    for (let i = 0; i < session.players.length; i++) {
      const p = session.players[i];
      if (!p.alive) continue;
      if (p.id === session.myId) {
        if (p.silencedSkillRound === session.round && !isImmuneToSilence(p)) {
          actions[p.id] = { type: "silenced", targetId: null };
        } else {
          const raw = humanAction || { type: "pass", targetId: null };
          const cand =
            raw.type === "kill" && raw.secondTargetId && raw.secondTargetId === raw.targetId
              ? Object.assign({}, raw, { secondTargetId: null })
              : raw;
          const check = validateNightAction(session, p, cand);
          actions[p.id] = check.ok ? cand : { type: "pass", targetId: null };
        }
      } else {
        const aiAct = chooseAiNightAction(session, p);
        const check = validateNightAction(session, p, aiAct);
        actions[p.id] = check.ok ? aiAct : { type: "pass", targetId: null };
      }
    }

    // AI HPH may deploy Peru Powder when human is 4T (legacy-save safe charge check)
    const peruSlotForAi = session.weasleyChest && session.weasleyChest.peru_powder;
    const peruRemForAi = peruSlotForAi
      ? peruSlotForAi.charges !== undefined
        ? Number(peruSlotForAi.charges || 0)
        : peruSlotForAi.used
          ? 0
          : 1
      : 0;
    if (
      my &&
      my.faction === "4T" &&
      peruRemForAi > 0 &&
      session.flags.peruDarknessRound !== session.round &&
      ((isDoubleKillNight(session) && Math.random() < 0.5) || (session.stage >= 3 && Math.random() < 0.22))
    ) {
      const aiHph = aliveByFaction(session, "HPH").find(
        (p) => !p.isHuman && (isImmuneToSilence(p) || p.silencedSkillRound !== session.round)
      );
      if (aiHph) useWeasleyItem(session, aiHph.id, "peru_powder", null, ctx);
    }

    session.nightActions = actions;

    const reportLines = [];
    const layerEvents = [];
    const evilIntel =
      session.flags.evilIntel || (session.flags.evilIntel = { harryId: null, spiedRoles: {}, sniffedIds: [], sharedLogs: [] });
    if (!evilIntel.spiedRoles) evilIntel.spiedRoles = {};
    if (!evilIntel.sniffedIds) evilIntel.sniffedIds = [];
    if (!Array.isArray(evilIntel.sharedLogs)) evilIntel.sharedLogs = [];
    const aiIntel =
      session.flags.aiIntel ||
      (session.flags.aiIntel = { hermioneScans: {}, arthurScans: {}, confirmedEvilIds: [], confirmedGoodIds: [] });

    // Optional MOD HPVN Chaos Event
    rollChaosEvent(session, reportLines);

    const dumbledoreShieldTargets = [];
    const dumbledoreProtectedByActor = {};
    const snapeGuardEntries = [];
    const mcgonagallShieldTargets = [];
    const hagridEscorts = [];
    const kingsleyActiveIds = [];
    const lupinRevives = [];
    const fleurActions = [];
    const fenrirActions = [];
    const cleanseTargets = [];
    const fredTargets = [];
    const umbridgeTargets = [];
    const escortsByTarget = {};
    let headlineFx = null;

    // Pre-pass: resolve Draco pledges BEFORE scans so same-night scans are seat-order independent!
    for (let i = 0; i < session.players.length; i++) {
      const actor = session.players[i];
      if (!actor.alive) continue;
      const act = actions[actor.id];
      if (!act) continue;
      if (act.type === "draco_pledge_hph" && !actor.dracoPledged) {
        actor.dracoPledged = true;
        actor.faction = "HPH";
        actor.knownIntel.push(`🦅 Đêm ${session.round}: Bạn đã chính thức đầu quân cho HỘI PHƯỢNG HOÀNG!`);
      } else if (act.type === "draco_pledge_4t" && !actor.dracoPledged) {
        actor.dracoPledged = true;
        actor.faction = "4T";
        actor.knownIntel.push(`🐍 Đêm ${session.round}: Bạn đã chính thức gia nhập TỬ THẦN THỰC TỬ!`);
        evilIntel.sharedLogs.push(`⚖️ Đêm ${session.round} · ${actor.name} (Draco) đã thề trung thành với phe 4T!`);
      }
    }

    for (let i = 0; i < session.players.length; i++) {
      const actor = session.players[i];
      if (!actor.alive) continue;
      const act = actions[actor.id];
      if (!act || act.type === "pass" || act.type === "silenced" || act.type === "locked" || act.type === "draco_pledge_hph" || act.type === "draco_pledge_4t") continue;
      const target = act.targetId ? getPlayer(session, act.targetId) : null;

      if (act.type === "dumbledore_protect" && target && target.alive && target.id !== actor.lastProtectedTargetId) {
        dumbledoreShieldTargets.push(target.id);
        dumbledoreProtectedByActor[actor.id] = target.id;
      } else if (act.type === "snape_guard" && target && target.alive && target.id !== actor.id) {
        snapeGuardEntries.push({ actorId: actor.id, targetId: target.id });
      } else if (act.type === "mcgonagall_shield" && target && target.alive) {
        mcgonagallShieldTargets.push(target.id);
      } else if (act.type === "hagrid_escort" && target && target.alive && target.id !== actor.id) {
        hagridEscorts.push({ actorId: actor.id, targetId: target.id });
      } else if (act.type === "kingsley_rescue" && actor.faction === "HPH") {
        kingsleyActiveIds.push(actor.id);
      } else if (act.type === "george_powder") {
        actor.georgeLastPowderRound = session.round;
        session.flags.peruDarknessRound = session.round;
      } else if (act.type === "lupin_revive" && target && !target.alive && !actor.lupinPotionUsed) {
        lupinRevives.push({ actorId: actor.id, targetId: target.id });
      } else if (act.type === "fred_candy" && target && target.alive) {
        fredTargets.push(target.id);
      } else if (act.type === "bill_cleanse" && target && target.alive) {
        cleanseTargets.push({ kind: "bill", targetId: target.id });
      } else if (act.type === "neville_awaken" && target && target.alive) {
        cleanseTargets.push({ kind: "neville", targetId: target.id });
        if (actor.faction === "HPH" && target.id !== actor.id) {
          if (!escortsByTarget[target.id]) escortsByTarget[target.id] = [];
          escortsByTarget[target.id].push(actor.id);
        }
      } else if (act.type === "umbridge_decree" && target && target.alive) {
        umbridgeTargets.push({ actorId: actor.id, targetId: target.id });
      } else if (act.type === "fleur_sword" && target && target.alive) {
        fleurActions.push({ actorId: actor.id, targetId: target.id });
      } else if (act.type === "fenrir_bite" && target && target.alive && !actor.fenrirBiteUsed) {
        fenrirActions.push({ actorId: actor.id, targetId: target.id });
      } else if (act.type === "escort" && actor.faction === "HPH" && target && target.alive && target.id !== actor.id) {
        if (!escortsByTarget[target.id]) escortsByTarget[target.id] = [];
        escortsByTarget[target.id].push(actor.id);
      } else if (act.type === "decoy_seal" && !actor.decoySealUsed && target && target.alive && target.id !== actor.id) {
        actor.decoySealUsed = true;
        actor.decoyRevealed = true;
        actor.revealedRole = true;
        const sealed = applySkillSilence(target, session.round + 1);
        reportLines.push(
          sealed
            ? `🪞 LỘ DIỆN PHONG ẤN! ${actor.name} công khai là Bản Sao Harry và phong ấn kỹ năng ${target.name} vòng kế tiếp!`
            : `🪞 LỘ DIỆN PHONG ẤN! ${actor.name} công khai là Bản Sao Harry nhưng ${target.name} (Kingsley) miễn nhiễm phong ấn!`
        );
        headlineFx = { type: "escort", label: "🪞 PHONG ẤN!", tone: "escort" };
      } else if (act.type === "hermione_scan" && target && target.alive) {
        let resultText = "";
        if (target.roleId === "harry" || target.roleId === "voldemort") {
          resultText = `📚 Đêm ${session.round} · Soi ${target.name}: ⚡ Bùa phản phệ — không thể soi Harry hoặc Voldemort!`;
          if (actor.faction === "4T") evilIntel.sharedLogs.push(resultText);
          else if (!actor.isHuman) aiIntel.hermioneScans[target.id] = "BOUNCE";
        } else if (target.roleId === "snape") {
          resultText = `📚 Đêm ${session.round} · Soi ${target.name}: 🧪 Tâm Trí Bất Khả Xâm Phạm`;
          if (actor.faction === "4T") evilIntel.sharedLogs.push(resultText);
          else if (!actor.isHuman) aiIntel.hermioneScans[target.id] = "OCCLUMENCY";
        } else if (target.roleId === "draco" && !target.dracoPledged) {
          // Draco disguises as Hagrid (HPH) until he pledges a side!
          resultText = `📚 Đêm ${session.round} · Soi ${target.name}: 🏍️ Rubeus Hagrid (🦅 HPH)`;
          if (actor.faction === "4T") {
            evilIntel.spiedRoles[target.id] = "hagrid";
            evilIntel.sharedLogs.push(resultText);
          } else if (!actor.isHuman) {
            aiIntel.hermioneScans[target.id] = "hagrid";
            if (!aiIntel.confirmedGoodIds.includes(target.id)) aiIntel.confirmedGoodIds.push(target.id);
          }
        } else {
          const tRole = ROLES[target.roleId];
          resultText = `📚 Đêm ${session.round} · Soi ${target.name}: ${tRole.icon} ${tRole.name} (${factionLabel(target.faction)})`;
          if (actor.faction === "4T") {
            evilIntel.spiedRoles[target.id] = target.roleId;
            evilIntel.sharedLogs.push(resultText);
            if (target.roleId === "harry") evilIntel.harryId = target.id;
          } else if (!actor.isHuman) {
            aiIntel.hermioneScans[target.id] = target.roleId;
            if (target.faction === "4T" && !aiIntel.confirmedEvilIds.includes(target.id)) aiIntel.confirmedEvilIds.push(target.id);
            else if (target.faction === "HPH" && !aiIntel.confirmedGoodIds.includes(target.id)) aiIntel.confirmedGoodIds.push(target.id);
          }
        }
        actor.knownIntel.push(resultText);
      } else if (act.type === "arthur_scan" && target && target.alive) {
        let resultText = "";
        if (target.roleId === "snape" || target.roleId === "voldemort") {
          resultText = `🧭 Đêm ${session.round} · Soi phe ${target.name}: 🧪 Tâm Trí Bất Khả Xâm Phạm`;
          if (!actor.isHuman && actor.faction !== "4T") aiIntel.arthurScans[target.id] = "OCCLUMENCY";
        } else {
          const effFac = target.roleId === "draco" && !target.dracoPledged ? "HPH" : target.faction;
          resultText = `🧭 Đêm ${session.round} · Soi phe ${target.name}: ${factionFullLabel(effFac)}`;
          if (actor.faction === "4T") {
            evilIntel.sharedLogs.push(resultText);
          } else if (!actor.isHuman) {
            aiIntel.arthurScans[target.id] = effFac;
            if (effFac === "4T" && !aiIntel.confirmedEvilIds.includes(target.id)) aiIntel.confirmedEvilIds.push(target.id);
            else if (effFac === "HPH" && !aiIntel.confirmedGoodIds.includes(target.id)) aiIntel.confirmedGoodIds.push(target.id);
          }
        }
        actor.knownIntel.push(resultText);
      } else if (act.type === "lucius_spy" && target && target.alive && target.faction !== "4T") {
        const tRole = ROLES[target.roleId];
        const resultText = `🐍 Đêm ${session.round} · ${actor.name} (Lucius) soi ${target.name}: ${tRole.icon} ${tRole.name} (${target.faction})`;
        actor.knownIntel.push(resultText);
        evilIntel.spiedRoles[target.id] = target.roleId;
        evilIntel.sharedLogs.push(resultText);
        if (target.roleId === "harry") evilIntel.harryId = target.id;
      } else if (act.type === "pettigrew_sniff" && target && target.alive && target.faction !== "4T") {
        let sniffVerdict = "✨ Vai Đặc Biệt";
        if (target.roleId === "harry") {
          sniffVerdict = "⚡ ĐÍCH DANH HARRY POTTER";
          evilIntel.harryId = target.id;
        } else if (target.roleId === "ron") {
          sniffVerdict = "🧡 ĐÍCH DANH RON WEASLEY";
        } else if (target.roleId === "snape") {
          sniffVerdict = "🧪 Tâm Trí Bất Khả Xâm Phạm";
        } else if (target.roleId === "decoy") {
          sniffVerdict = "🪞 Bản Sao";
        }
        const sniffLog = `🐀 Đêm ${session.round} · ${actor.name} (Đuôi Trùn) đánh hơi ${target.name}: ${sniffVerdict}`;
        actor.knownIntel.push(sniffLog);
        evilIntel.sharedLogs.push(sniffLog);
        if (!evilIntel.sniffedIds.includes(target.id)) evilIntel.sniffedIds.push(target.id);
      }
    }

    // Always update Dumbledore consecutive-night tracker per actor (clears on pass/silenced; multi-actor safe!)
    for (let di = 0; di < session.players.length; di++) {
      const dp = session.players[di];
      if (dp.roleId === "dumbledore" && dp.alive) {
        dp.lastProtectedTargetId = dumbledoreProtectedByActor[dp.id] || null;
      }
    }

    // Determine 4T Kill Targets
    const killTargets = [];
    const killSourceByTarget = {};
    const peruActive = session.flags.peruDarknessRound === session.round;
    const luciusLocked = session.flags.luciusLockRound === session.round;
    const dkNow = isDoubleKillNight(session);
    const largeAmbush = isLargeAmbushNight(session);
    const voldy = session.players.find((p) => p.roleId === "voldemort" && p.alive);

    if (peruActive) {
      reportLines.push("🌑 BỘT KHÓI MÙ PERU! Màn sương đen kịt khiến toàn bộ Tử Thần Thực Tử bị SULK — không có đòn ám sát nào đêm nay!");
      headlineFx = { type: "weasley", label: "🌑 KHÓI PERU!", tone: "sectumsempra" };
    } else if (luciusLocked) {
      reportLines.push("🔒 MỐI LIÊN KẾT MALFOY ĐỨT GÃY! Chúa Tể Voldemort bị khóa phép sau khi Lucius ngã xuống — đêm nay 4T không thể ám sát!");
      headlineFx = { type: "escort", label: "🔒 VOLDEMORT KHÓA!", tone: "escort" };
    } else {
      const voldyAct = voldy ? actions[voldy.id] : null;
      const killVoteCounts = {};
      const addVote = (voter, tid) => {
        const tp = getPlayer(session, tid);
        if (!tp || !tp.alive || tp.faction === "4T") return;
        if (voter && voter.roleId === "pettigrew" && tp.roleId === "harry") {
          const debtMsg = `⚠️ BÀN TAY BẠC PHẢN PHỆ (Đêm ${session.round}): Món Nợ Sinh Mệnh khiến ${voter.name} không thể bỏ phiếu ám sát ${tp.name} (Harry)!`;
          voter.knownIntel.push(debtMsg);
          evilIntel.sharedLogs.push(debtMsg);
          evilIntel.harryId = tp.id;
          return;
        }
        killVoteCounts[tid] = (killVoteCounts[tid] || 0) + 1;
      };

      for (let i = 0; i < session.players.length; i++) {
        const p = session.players[i];
        if (!p.alive || p.faction !== "4T" || p.roleId === "voldemort") continue;
        const a = actions[p.id];
        if (!a || a.type === "abstain_kill" || a.type === "silenced") continue;
        if (a.type === "kill_vote" && a.targetId) addVote(p, a.targetId);
      }

      if (voldyAct && voldyAct.type === "abstain_kill") {
        reportLines.push("🚫 ÁN BINH BẤT ĐỘNG! Chúa Tể Voldemort chủ động thu đũa thăm dò — bầu trời đêm nay yên ắng!");
      } else {
        if (voldyAct && voldyAct.type === "kill" && voldyAct.targetId) {
          const primary = getPlayer(session, voldyAct.targetId);
          if (primary && primary.alive && primary.faction !== "4T") {
            killTargets.push(primary.id);
            killSourceByTarget[primary.id] = "voldemort";
          }
        } else if (voldyAct && voldyAct.type === "silenced") {
          // Keep Voldemort silence private to 4T so HPH cannot deduce Voldemort from Decoy/Snape silence!
          const sMsg = `🤫 Đêm ${session.round} · Chúa Tể Voldemort đang bị phong ấn kỹ năng đêm nay!`;
          if (voldy && Array.isArray(voldy.knownIntel)) voldy.knownIntel.push(sMsg);
          if (evilIntel && Array.isArray(evilIntel.sharedLogs)) evilIntel.sharedLogs.push(sMsg);
        }

        const maxKills = dkNow ? 2 : 1;
        if (dkNow && voldyAct && voldyAct.type === "kill" && voldyAct.secondTargetId) {
          const sec = getPlayer(session, voldyAct.secondTargetId);
          if (sec && sec.alive && sec.faction !== "4T" && !killTargets.includes(sec.id)) {
            killTargets.push(sec.id);
            killSourceByTarget[sec.id] = "voldemort";
          }
        }
        const sortedVotes = Object.keys(killVoteCounts).sort((a, b) => killVoteCounts[b] - killVoteCounts[a]);
        for (let i = 0; i < sortedVotes.length && killTargets.length < maxKills; i++) {
          if (!killTargets.includes(sortedVotes[i])) {
            killTargets.push(sortedVotes[i]);
            killSourceByTarget[sortedVotes[i]] = "ally";
          }
        }
        if (dkNow && killTargets.length < 2 && voldyAct && voldyAct.type === "kill") {
          const extraPool = alivePlayers(session).filter((p) => p.faction !== "4T" && !killTargets.includes(p.id));
          if (extraPool.length) {
            const extra = pick(extraPool);
            killTargets.push(extra.id);
            killSourceByTarget[extra.id] = "voldemort";
          }
        }
      }
    }

    if (dkNow && killTargets.length >= 2) {
      reportLines.unshift(
        largeAmbush
          ? "⚡ PHỤC KÍCH LỚN CHẶNG 3 (N ≥ 12)! Bầu trời bùng lửa — 4T tung 2 tia chớp lục liên hoàn!"
          : "🔥 CƠN THỊNH NỘ BELLATRIX KÍCH HOẠT! Bầu trời đêm xé toạc bởi 2 tia chớp lục Ám Sát Kép!"
      );
    }

    const st = {
      reportLines,
      layerEvents,
      deathsThisNight: [],
      pendingKillQueue: killTargets.map((id) => ({ victimId: id, source: killSourceByTarget[id] || "ally" })),
      dumbledoreShieldTargets,
      snapeGuardEntries,
      mcgonagallShieldTargets,
      chaosShieldTargetId: session.flags.chaosShieldTargetId || null,
      kingsleyActiveIds,
      hagridEscorts,
      escortsByTarget,
      lupinRevives,
      fleurActions,
      fenrirActions,
      cleanseTargets,
      umbridgeTargets,
      fredTargets,
      killTargets,
      headlineFx,
    };

    return finishNightResolution(session, st, ctx);
  }

  /* ==========================================================================
     DAY DEBATE, MOODY 1-SHOT, EXPELLIARMUS & INTERRUPT RESUME
     ========================================================================== */
  function generateAiDayDebate(session) {
    // Keep scapegoat target for 4T AI day-vote logic; no bot chat or ghost bubbles in stream.
    const aliveHph = aliveByFaction(session, "HPH");
    session.flags.aiDayScapegoatId = aliveHph.length ? pick(aliveHph).id : null;
  }

  function executeMoodyShot(session, shooterId, targetId, ctx) {
    if (!session || session.phase !== "day" || session.pendingInterrupt) return false;
    const moody = getPlayer(session, shooterId);
    const target = getPlayer(session, targetId);
    if (!moody || !moody.alive || moody.roleId !== "moody" || moody.moodyUsed) return false;
    if (moody.silencedSkillRound === session.round && !isImmuneToSilence(moody)) return false;
    if (!target || !target.alive || target.id === moody.id) return false;

    moody.moodyUsed = true;
    moody.revealedRole = true;
    const lines = [];
    killPlayer(target, "Bị Mắt Điên Moody bắn Ngày " + session.round, session.round, session, lines);
    lines.unshift(
      `👁️ AVADA KEDAVRA! ${moody.name} (Mắt Điên Moody) bắn lén hạ gục tức thì ${target.name} (${ROLES[target.roleId].icon} ${ROLES[target.roleId].name} · ${target.faction})!`
    );

    const sameTeam = target.faction === moody.faction;
    if (sameTeam) {
      killPlayer(moody, "Ân hận bắn nhầm đồng minh Ngày " + session.round, session.round, session, lines);
      lines.push(`💔 BẮN NHẦM ĐỒNG MINH! ${moody.name} tự kết liễu vì ân hận!`);
      session.fx = { type: "kill", label: "💔 BẮN NHẦM!", tone: "kill" };
      queueSfx(session, "kill");
    } else if (target.faction !== "NEUTRAL") {
      lines.push(`🎯 PHÁT ĐẠN THẦN SÁNG CHÍ MẠNG! Đã loại kẻ địch ${factionLabel(target.faction)}!`);
      session.fx = { type: "golden_flame", label: "👁️ HẠ GỤC ĐỊCH!", tone: "win" };
      queueSfx(session, "golden_flame");
    } else {
      lines.push(`⚖️ Phát đạn trúng phe Trung Lập (${ROLES[target.roleId].short}) — không phản phệ và Jester không kích hoạt thắng!`);
      session.fx = { type: "escort", label: "👁️ BẮN TRUNG LẬP", tone: "escort" };
      queueSfx(session, "spell");
    }

    recordMatchEvent(session, `👁️ Ngày ${session.round} · Phát Đạn Moody`, lines);
    pushBubble(
      session,
      {
        kind: "vote",
        author: "👁️ Phát Đạn Mắt Điên Moody",
        icon: "👁️",
        fxLabel: sameTeam ? "BẮN NHẦM!" : target.faction !== "NEUTRAL" ? "TRÚNG ĐỊCH!" : "TRUNG LẬP",
        fxTone: sameTeam ? "kill" : target.faction !== "NEUTRAL" ? "win" : "escort",
        lines,
      },
      ctx
    );

    const winRes = evaluateWinCondition(session);
    if (winRes) {
      finalizeGame(session, winRes.winner, winRes.reason, ctx);
      return true;
    }

    ensureValidSelectedTarget(session);
    return true;
  }

  function chooseAiDayVote(session, bot, humanVoteTarget) {
    if (!bot || !bot.alive) return null;
    if (bot.silencedVoteRound === session.round && !isImmuneToSilence(bot)) return null;
    const alive = alivePlayers(session).filter((p) => p.id !== bot.id);
    if (!alive.length) return "ABSTAIN";

    const aiIntel = session.flags.aiIntel || { confirmedEvilIds: [], confirmedGoodIds: [] };
    const evilIntel = session.flags.evilIntel || { harryId: null };

    if (bot.faction === "4T") {
      const hphTargets = alive.filter((p) => p.faction !== "4T");
      if (!hphTargets.length) return "ABSTAIN";
      if (evilIntel.harryId && Math.random() < 0.42) {
        const harry = hphTargets.find((p) => p.id === evilIntel.harryId);
        if (harry) return harry.id;
      }
      const pool = hphTargets.filter((p) => !p.decoyRevealed);
      const usePool = pool.length ? pool : hphTargets;
      if (session.flags.aiDayScapegoatId) {
        const scape = usePool.find((p) => p.id === session.flags.aiDayScapegoatId);
        const scapeProb = session.round === 1 ? 0.25 : 0.46;
        if (scape && Math.random() < scapeProb) return scape.id;
      }
      return pick(usePool).id;
    }

    const knownEvil = alive.find((p) => aiIntel.confirmedEvilIds.includes(p.id) || p.ratEscaped);
    if (knownEvil && Math.random() < 0.85) return knownEvil.id;

    const suspects = alive.filter((p) => !p.decoyRevealed && !aiIntel.confirmedGoodIds.includes(p.id));
    if (!suspects.length) return "ABSTAIN";

    if (humanVoteTarget && humanVoteTarget !== "ABSTAIN" && humanVoteTarget !== bot.id) {
      const ht = suspects.find((p) => p.id === humanVoteTarget);
      if (ht && Math.random() < 0.38) return ht.id;
    }

    const aliveAll = alivePlayers(session);
    const aliveEvilN = aliveAll.filter((p) => p.faction === "4T").length;
    const aliveNonEvilN = aliveAll.length - aliveEvilN;
    const criticalParity = aliveNonEvilN - aliveEvilN <= 2;

    if (session.flags.aiDaySuspectId) {
      const sharedSuspect = suspects.find((p) => p.id === session.flags.aiDaySuspectId);
      if (sharedSuspect && Math.random() < (criticalParity ? 0.62 : 0.5)) {
        return sharedSuspect.id;
      }
    }

    const aliveEvilSuspects = suspects.filter((p) => p.faction === "4T");
    if (aliveEvilSuspects.length && Math.random() < (criticalParity ? 0.46 : 0.44)) {
      return pick(aliveEvilSuspects).id;
    }

    if (session.stage === 1 && !criticalParity && Math.random() < 0.14) return "ABSTAIN";
    return pick(suspects).id;
  }

  function maybeTriggerAiMoodyDayShot(session, ctx) {
    if (!session || session.phase !== "day") return false;
    const aiMoody = alivePlayers(session).find(
      (p) => !p.isHuman && p.roleId === "moody" && !p.moodyUsed && p.silencedSkillRound !== session.round
    );
    if (!aiMoody) return false;
    if (aiMoody.faction === "4T") {
      // Fenrir-bitten 4T Moody uses 4T intel only and NEVER shoots a 4T teammate!
      const evilIntel = (session.flags && session.flags.evilIntel) || { harryId: null };
      const nonEvil = alivePlayers(session).filter((p) => p.id !== aiMoody.id && p.faction !== "4T");
      if (!nonEvil.length) return false;
      const knownHarry = evilIntel.harryId ? nonEvil.find((p) => p.id === evilIntel.harryId) : null;
      if (knownHarry && Math.random() < 0.45) {
        return executeMoodyShot(session, aiMoody.id, knownHarry.id, ctx);
      }
      if (session.stage >= 3 && Math.random() < 0.25) {
        return executeMoodyShot(session, aiMoody.id, pick(nonEvil).id, ctx);
      }
      return false;
    }
    const aiIntel = (session.flags && session.flags.aiIntel) || { confirmedEvilIds: [] };
    const ironcladEvil = alivePlayers(session).find(
      (p) => p.id !== aiMoody.id && (aiIntel.confirmedEvilIds.includes(p.id) || p.ratEscaped)
    );
    if (ironcladEvil && Math.random() < 0.72) {
      return executeMoodyShot(session, aiMoody.id, ironcladEvil.id, ctx);
    }
    return false;
  }

  function finishDayTransition(session, lines, voteFx, ctx) {
    recordMatchEvent(session, `⚖️ Ngày ${session.round} · Phán Quyết Tước Đũa`, lines);
    session.fx = voteFx;
    pushBubble(
      session,
      {
        kind: "vote",
        author: `⚖️ Phán Quyết Tước Đũa · Ngày ${session.round}`,
        icon: "⚖️",
        fxLabel: voteFx.label,
        fxTone: voteFx.tone,
        lines,
      },
      ctx
    );

    const postVoteWin = evaluateWinCondition(session);
    if (postVoteWin) {
      finalizeGame(session, postVoteWin.winner, postVoteWin.reason, ctx);
      return true;
    }

    session.stage += 1;
    session.round += 1;

    const arrivalWin = evaluateWinCondition(session);
    if (arrivalWin) {
      finalizeGame(session, arrivalWin.winner, arrivalWin.reason, ctx);
      return true;
    }

    session.phase = "night";
    session.nightActions = {};
    session.votes = {};
    session.ghostVotes = {};
    ensureValidSelectedTarget(session);

    const nextStage = getStageMeta(session, session.stage);
    const specialAlerts = [];
    if (session.flags.bellatrixDoubleKillRound === session.round) specialAlerts.push("🔥 ÁM SÁT KÉP (Bellatrix)!");
    if (isLargeAmbushNight(session)) specialAlerts.push("⚡ PHỤC KÍCH LỚN CHẶNG 3 (2 mục tiêu)!");
    if (session.flags.luciusLockRound === session.round) specialAlerts.push("🔒 Voldemort bị KHÓA ám sát (Lucius)!");

    pushBubble(
      session,
      {
        kind: "system",
        author: `🌙 Chặng ${session.stage}/${session.totalStages} · ${nextStage.name}`,
        icon: "🌙",
        fxLabel: nextStage.mod.toUpperCase(),
        fxTone: nextStage.safeEscort ? "escort" : "kill",
        text:
          `Phi đội tiến vào ${nextStage.name} (${nextStage.mod}).` +
          (specialAlerts.length ? " " + specialAlerts.join(" ") : " Màn đêm buông xuống — chọn hành động cho Đêm " + session.round + "!"),
      },
      ctx
    );
    return true;
  }

  function resolveDayVotes(session, humanVoteTarget, ctx) {
    if (!session || session.phase !== "day" || session.pendingInterrupt) return false;

    // Pick a single fair shared discussion suspect for HPH bots so larger rooms don't scatter blindly
    const aiIntelForDay = session.flags.aiIntel || { confirmedGoodIds: [] };
    const aliveForDay = alivePlayers(session);
    const daySuspectPool = aliveForDay.filter(
      (p) => !p.decoyRevealed && !(aiIntelForDay.confirmedGoodIds || []).includes(p.id)
    );
    const evilSuspectPool = daySuspectPool.filter((p) => p.faction === "4T");
    const nonEvilSuspectPool = daySuspectPool.filter((p) => p.faction !== "4T");
    if (daySuspectPool.length) {
      const jesterInPool = daySuspectPool.find((p) => p.roleId === "jester" && p.faction === "NEUTRAL");
      if (jesterInPool && Math.random() < 0.11) {
        session.flags.aiDaySuspectId = jesterInPool.id;
      } else {
        const evilRatio = daySuspectPool.length ? evilSuspectPool.length / daySuspectPool.length : 0.3;
        const evilSusProb = Math.min(0.56, Math.max(0.32, evilRatio + 0.14));
        const pickEvil = evilSuspectPool.length > 0 && (nonEvilSuspectPool.length === 0 || Math.random() < evilSusProb);
        session.flags.aiDaySuspectId = pick(pickEvil ? evilSuspectPool : nonEvilSuspectPool).id;
      }
    } else {
      session.flags.aiDaySuspectId = null;
    }

    const votes = {};
    const ghostVotes = {};
    const counts = {};
    const silencedNames = [];

    for (let i = 0; i < session.players.length; i++) {
      const p = session.players[i];
      if (!p.alive) {
        // MOD HPVN Ghost Voting (0.5 power)
        if (session.ghostVoteEnabled) {
          let gChoice = "ABSTAIN";
          if (p.id === session.myId) {
            const tp = humanVoteTarget && humanVoteTarget !== "ABSTAIN" ? getPlayer(session, humanVoteTarget) : null;
            gChoice = tp && tp.alive ? tp.id : "ABSTAIN";
          } else {
            const aliveTargets = alivePlayers(session);
            gChoice = aliveTargets.length && Math.random() < 0.6 ? pick(aliveTargets).id : "ABSTAIN";
          }
          ghostVotes[p.id] = gChoice;
          if (gChoice !== "ABSTAIN") counts[gChoice] = (counts[gChoice] || 0) + 0.5;
        }
        continue;
      }

      if (p.silencedVoteRound === session.round && !isImmuneToSilence(p)) {
        silencedNames.push(p.name);
        continue;
      }
      let choice = "ABSTAIN";
      if (p.id === session.myId) {
        if (humanVoteTarget && humanVoteTarget !== "ABSTAIN") {
          const tp = getPlayer(session, humanVoteTarget);
          choice = tp && tp.alive && tp.id !== p.id ? tp.id : "ABSTAIN";
        }
      } else {
        choice = chooseAiDayVote(session, p, humanVoteTarget) || "ABSTAIN";
      }
      votes[p.id] = choice;
      if (choice !== "ABSTAIN") {
        counts[choice] = (counts[choice] || 0) + 1;
      }
    }

    session.votes = votes;
    session.ghostVotes = ghostVotes;

    let topId = null;
    let topCount = 0;
    let tie = false;
    Object.keys(counts).forEach((tid) => {
      const c = counts[tid];
      if (c > topCount) {
        topId = tid;
        topCount = c;
        tie = false;
      } else if (c === topCount && c > 0) {
        tie = true;
      }
    });

    const fmtVote = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
    const tallyText = Object.keys(counts)
      .sort((a, b) => counts[b] - counts[a])
      .map((tid) => {
        const tp = getPlayer(session, tid);
        return `${tp ? tp.name : tid} (${fmtVote(counts[tid])})`;
      })
      .join(" · ");

    const lines = [tallyText ? `🗳️ Kiểm phiếu Tước Đũa: ${tallyText}` : "🗳️ Toàn bộ phi đội bỏ phiếu trắng!"];
    if (silencedNames.length) lines.push(`🍬 Mất quyền biểu quyết hôm nay: ${silencedNames.join(", ")}`);

    let voteFx = { type: "vote", label: "⚖️ HÒA PHIẾU", tone: "escort" };

    if (!topId || tie) {
      lines.push("⚖️ Phiếu bầu hòa — không ai bị Tước Đũa ở Ngày " + session.round + "!");
      queueSfx(session, "vote");
    } else {
      const target = getPlayer(session, topId);
      if (target && target.alive) {
        // Jester instant lynch win (ONLY while still NEUTRAL — disabled if bitten by Fenrir!)
        if (target.roleId === "jester" && target.faction === "NEUTRAL") {
          target.revealedRole = true;
          session.flags.jesterWinnerId = target.id;
          lines.push(`🃏 KẺ HỀ PEEVES CHIẾN THẮNG! Hội đồng đã bị ${target.name} lừa Tước Đũa đúng vào chính mình!`);
          voteFx = { type: "golden_flame", label: "🃏 JESTER THẮNG!", tone: "win" };
          queueSfx(session, "golden_flame");
        } else if (target.roleId === "pettigrew" && !target.ratEscaped) {
          target.ratEscaped = true;
          target.revealedRole = true;
          target.silencedVoteRound = session.round + 1;
          lines.push(`🐀 HÓA CHUỘT ĐÀO TẨU! ${target.name} (Peter Pettigrew) tự cắt ngón tay trốn thoát khỏi án Tước Đũa! (Mất phiếu Ngày ${session.round + 1})`);
          voteFx = { type: "rat_escape", label: "🐀 HÓA CHUỘT!", tone: "sectumsempra" };
          queueSfx(session, "sectumsempra");
        } else if (target.roleId === "tonks") {
          const cands = buildTonksCandidates(session, target.id);
          if (cands.length > 0) {
            if (target.isHuman) {
              session.pendingInterrupt = {
                type: "TONKS_MORPH",
                playerId: target.id,
                origin: "day",
                reason: "✨ Bạn vừa bị Tước Đũa! Chọn 1 phù thủy để biến hình kế thừa vai trò & tiếp tục chiến đấu!",
                candidates: cands,
                deferredDay: { lines, voteFx: { type: "sectumsempra", label: "✨ TONKS BIẾN HÌNH!", tone: "sectumsempra" } },
              };
              session.fx = { type: "sectumsempra", label: "✨ CHỌN BIẾN HÌNH!", tone: "sectumsempra" };
              return true;
            }
            const donor = getPlayer(session, pick(cands));
            applyTonksMorph(session, target, donor, lines);
            voteFx = { type: "sectumsempra", label: "✨ TONKS BIẾN HÌNH!", tone: "sectumsempra" };
          } else {
            killPlayer(target, "Tước đũa Ngày " + session.round, session.round, session, lines);
          }
        } else {
          killPlayer(target, "Tước đũa Ngày " + session.round, session.round, session, lines);
          lines.push(
            `⚡ EXPELLIARMUS! ${target.name} nhận ${fmtVote(topCount)} phiếu và bị Tước Đũa — lộ diện: ${ROLES[target.roleId].icon} ${ROLES[target.roleId].name} (${target.faction})!`
          );
          voteFx = {
            type: "kill",
            label: target.faction === "4T" ? "⚡ TƯỚC ĐŨA 4T!" : "💀 TƯỚC NHẦM!",
            tone: target.faction === "4T" ? "win" : "kill",
          };
          queueSfx(session, target.faction === "4T" ? "golden_flame" : "kill");

          if (target.roleId === "bellatrix") {
            session.flags.bellatrixDoubleKillRound = session.round + 1;
            lines.push(`🔥 CƠN THỊNH NỘ BELLATRIX! Đêm ${session.round + 1} phe 4T được ÁM SÁT KÉP (2 mục tiêu)!`);
          }
          if (target.roleId === "lucius") {
            session.flags.luciusLockRound = session.round + 1;
            lines.push(`🐍 GIA TỘC MALFOY ĐỨT GÃY! Chúa Tể Voldemort bị KHÓA không thể ám sát Đêm ${session.round + 1}!`);
          }
        }
      }
    }

    return finishDayTransition(session, lines, voteFx, ctx);
  }

  function resolveInterrupt(session, choiceId, ctx) {
    if (!session || !session.pendingInterrupt) return false;
    const intr = session.pendingInterrupt;
    const actor = getPlayer(session, intr.playerId);
    const validId = intr.candidates.includes(choiceId) ? choiceId : intr.candidates[0];
    const target = getPlayer(session, validId);
    if (!actor || !target) {
      session.pendingInterrupt = null;
      return false;
    }

    session.pendingInterrupt = null;

    if (intr.origin === "day") {
      const lines = (intr.deferredDay && intr.deferredDay.lines) || [];
      const voteFx = (intr.deferredDay && intr.deferredDay.voteFx) || { type: "sectumsempra", label: "✨ BIẾN HÌNH!", tone: "sectumsempra" };
      if (intr.type === "TONKS_MORPH") {
        applyTonksMorph(session, actor, target, lines);
      }
      return finishDayTransition(session, lines, voteFx, ctx);
    }

    const st = intr.deferredState;
    if (intr.type === "MUNDUNGUS_SWAP") {
      applyMundungusSwapVictim(session, actor, target, st, ctx);
    } else if (intr.type === "TONKS_MORPH") {
      st.layerEvents.push("TONKS_MORPH");
      applyTonksMorph(session, actor, target, st.reportLines);
      st.headlineFx = { type: "sectumsempra", label: "✨ TONKS BIẾN HÌNH!", tone: "sectumsempra" };
      queueSfx(session, "spell");
    }
    return finishNightResolution(session, st, ctx);
  }

  /* ==========================================================================
     RENDERING (COMPOSER FIRST — RIGHT UNDER HUD & ABOVE SEATS!)
     ========================================================================== */
  function cornerSvg(cls) {
    return `<svg class="sp-corner ${cls}" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M1.5 14V4.5C1.5 2.84 2.84 1.5 4.5 1.5H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M5 9.5V5.5H9" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity="0.72"/></svg>`;
  }

  function countRemainingWeasley(session) {
    if (!session.weasleyChest) return 0;
    return Object.keys(WEASLEY_ITEMS).reduce((sum, k) => {
      const s = session.weasleyChest[k];
      if (!s) return sum;
      return sum + (s.charges !== undefined ? s.charges : s.used ? 0 : 1);
    }, 0);
  }

  function totalWeasleyMax(session) {
    if (!session.weasleyChest) return 3;
    return Object.keys(WEASLEY_ITEMS).reduce((sum, k) => {
      const s = session.weasleyChest[k];
      return sum + (s && s.maxCharges ? s.maxCharges : 1);
    }, 0);
  }

  /* ==========================================================================
     PRIVATE 4T SECRET CHAT (NIGHT & DAY, ALIVE & DEAD 4T GHOSTS)
     ========================================================================== */
  function getViewerPlayer(session, ctx) {
    if (!session || !Array.isArray(session.players) || !session.players.length) return null;
    if (ctx && ctx.viewerId !== undefined && ctx.viewerId !== null && String(ctx.viewerId) !== "") {
      return getPlayer(session, String(ctx.viewerId)) || null;
    }
    return getPlayer(session, session.myId) || session.players[0];
  }

  function canUseEvilChat(player) {
    return Boolean(player && player.faction === "4T");
  }

  function getEvilFeedCount(session) {
    const msgs = session && Array.isArray(session.evilChat) ? session.evilChat.length : 0;
    const seq = Math.max(Number((session && session.evilChatSeq) || 0), msgs);
    const intel =
      session && session.flags && session.flags.evilIntel && Array.isArray(session.flags.evilIntel.sharedLogs)
        ? session.flags.evilIntel.sharedLogs.length
        : 0;
    return seq + intel;
  }

  function getEvilUnreadCount(session, viewer) {
    if (!canUseEvilChat(viewer) || (session && session.showEvilChat)) return 0;
    const seen =
      session && session.evilChatSeenBy && viewer.id ? Number(session.evilChatSeenBy[viewer.id] || 0) : 0;
    return Math.max(0, getEvilFeedCount(session) - seen);
  }

  function markEvilChatSeen(session, viewer) {
    if (!session || !canUseEvilChat(viewer)) return;
    if (!session.evilChatSeenBy || typeof session.evilChatSeenBy !== "object") {
      session.evilChatSeenBy = {};
    }
    session.evilChatSeenBy[viewer.id] = getEvilFeedCount(session);
  }

  function pushEvilChatMessage(session, senderOrId, rawText, ctx) {
    if (!session || !Array.isArray(session.players)) return null;
    const sender = typeof senderOrId === "string" ? getPlayer(session, senderOrId) : senderOrId;
    if (!canUseEvilChat(sender)) return null;
    if (session.phase !== "night" && session.phase !== "day") return null;
    const text = String(rawText == null ? "" : rawText)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, EVIL_CHAT_MAX_CHARS);
    if (!text) return null;

    if (!Array.isArray(session.evilChat)) session.evilChat = [];
    session.evilChatSeq = Math.max(Number(session.evilChatSeq || 0), session.evilChat.length) + 1;
    const role = ROLES[sender.roleId] || ROLES.decoy;
    const nowTimeFn = ctx && typeof ctx.nowTime === "function" ? ctx.nowTime : defaultNowTime;
    const entry = {
      id: "ec-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      userId: sender.id,
      author: sender.name,
      icon: sender.icon,
      roleShort: role.short,
      alive: Boolean(sender.alive),
      phase: session.phase,
      round: session.round,
      text,
      time: nowTimeFn(),
    };
    session.evilChat.push(entry);
    if (session.evilChat.length > EVIL_CHAT_MAX_MESSAGES) {
      session.evilChat = session.evilChat.slice(session.evilChat.length - EVIL_CHAT_MAX_MESSAGES);
    }
    session.evilChatDraft = "";
    markEvilChatSeen(session, sender);
    if (ctx && typeof ctx.sendEvilChat === "function") {
      ctx.sendEvilChat(session, entry);
    }
    playSfx(session, "click");
    return entry;
  }

  function renderHudHtml(session, my, esc) {
    const sid = esc(session.id);
    const stageList = FLIGHT_STAGES[session.totalStages] || FLIGHT_STAGES[4];
    const phaseLabel =
      session.phase === "night"
        ? `🌙 Đêm ${session.round}`
        : session.phase === "day"
          ? `☀️ Ngày ${session.round}`
          : "🏆 Kết thúc";
    const phaseCls = session.phase === "day" ? "is-day" : session.phase === "end" ? "is-end" : "";
    const aliveTotal = alivePlayers(session).length;
    const remWeasley = countRemainingWeasley(session);
    const maxWeasley = totalWeasleyMax(session);
    const modeTag =
      session.gameMode === "MOD_HPVN" ? "MOD HPVN" : session.gameMode === "CUSTOM" ? "Tùy Biến" : "Cổ Điển";
    const evilAccess = canUseEvilChat(my);
    const evilUnread = evilAccess ? getEvilUnreadCount(session, my) : 0;
    const evilBtnHtml = evilAccess
      ? `<button type="button" class="sp-mini-btn sp-evil-btn ${session.showEvilChat ? "is-active" : ""}" data-sp-action="toggle_evil_chat" data-sp-sid="${sid}" aria-pressed="${session.showEvilChat ? "true" : "false"}" title="Kênh Mật 4T (Đêm & Ngày, kể cả Bóng Ma 4T)">🐍 Mật 4T${evilUnread > 0 ? ` <span class="sp-evil-badge">${evilUnread}</span>` : ""}</button>`
      : "";

    const trackHtml = stageList
      .map((st, idx) => {
        const isDone =
          st.stage < session.stage ||
          (session.phase === "end" && session.winnerFaction === "HPH" && session.stage >= session.totalStages);
        const isCurrent = st.stage === session.stage && session.phase !== "end";
        const cls = [
          "sp-step-node",
          isDone ? "is-done" : "",
          isCurrent ? "is-current" : "",
          !st.safeEscort && !st.isFinal ? "is-danger-stage" : "",
        ]
          .filter(Boolean)
          .join(" ");
        const lineHtml =
          idx > 0 ? `<span class="sp-step-line${isDone || isCurrent ? " is-done" : ""}" aria-hidden="true"></span>` : "";
        return `${lineHtml}<span class="${cls}" title="${esc(st.name)} (${esc(st.mod)})"><span class="sp-step-dot" aria-hidden="true"></span><span class="sp-step-label">${esc(st.short)}</span></span>`;
      })
      .join("");

    const flags = (session && session.flags) || {};
    const flagsHtml = [
      `<span class="sp-flag-badge is-mode">${esc(modeTag)}</span>`,
      flags.goldenFlameUsed
        ? `<span class="sp-flag-badge is-spent">✓ Lửa Đã Dùng</span>`
        : `<span class="sp-flag-badge">⚡ Lửa Vàng</span>`,
    ];
    if (flags.peruDarknessRound === session.round && session.phase === "night") {
      flagsHtml.push(`<span class="sp-flag-badge is-darkness">🌑 Khói Peru SULK</span>`);
    }
    if (isDoubleKillNight(session) && session.phase !== "end") {
      flagsHtml.push(`<span class="sp-flag-badge is-alert">🔥 ${isLargeAmbushNight(session) ? "Phục Kích Kép!" : "Ám Sát Kép!"}</span>`);
    }
    if (flags.luciusLockRound === session.round && session.phase !== "end") {
      flagsHtml.push(`<span class="sp-flag-badge is-lock">🔒 Voldemort Khóa</span>`);
    }
    if (session.ghostVoteEnabled && session.phase !== "end") {
      flagsHtml.push(`<span class="sp-flag-badge is-darkness">👻 Ma 0.5p</span>`);
    }

    const isHostViewer = Boolean(my && my.id === session.myId);
    return `
      <div class="sp-hud">
        <div class="sp-hud-top">
          <div class="sp-title-group">
            <span class="sp-title">⚡ 7 Potters</span>
            <span class="sp-phase-pill ${phaseCls}">${phaseLabel}</span>
            <span class="sp-count-meta">✈️ ${aliveTotal}/${session.playerCount}</span>
            ${
              isHostViewer
                ? `<button type="button" class="sp-mini-btn sp-hud-config-btn ${session.showSetup ? "is-active" : ""}" data-sp-action="toggle_setup" data-sp-sid="${sid}" aria-pressed="${session.showSetup ? "true" : "false"}" title="Cài đặt bàn, chế độ, số người chơi & số 4T">⚙️ ${session.playerCount}p · ${session.evilCount} 4T</button>`
                : `<span class="sp-count-meta">⚙️ ${session.playerCount}p · ${session.evilCount} 4T</span>`
            }
          </div>
          <div class="sp-tools">
            ${evilBtnHtml}
            <button type="button" class="sp-mini-btn ${session.showWeasley ? "is-active" : ""}" data-sp-action="toggle_weasley" data-sp-sid="${sid}" aria-pressed="${session.showWeasley ? "true" : "false"}" title="Rương Bảo Bối Weasley">🎁 ${remWeasley}/${maxWeasley}</button>
            <button type="button" class="sp-mini-btn sp-icon-btn ${session.showRules ? "is-active" : ""}" data-sp-action="toggle_rules" data-sp-sid="${sid}" aria-pressed="${session.showRules ? "true" : "false"}" aria-label="Luật & 27 lá Tarot" title="Luật & 27 lá Tarot">📖</button>
            <button type="button" class="sp-mini-btn sp-icon-btn ${session.expanded ? "is-active" : ""}" data-sp-action="toggle_expand" data-sp-sid="${sid}" aria-pressed="${session.expanded ? "true" : "false"}" aria-label="Mở rộng / Thu gọn" title="Mở rộng / Thu gọn">${session.expanded ? "⤡" : "⤢"}</button>
            <button type="button" class="sp-mini-btn sp-icon-btn" data-sp-action="toggle_sfx" data-sp-sid="${sid}" aria-pressed="${session.sfxEnabled !== false ? "true" : "false"}" aria-label="Bật/tắt âm thanh" title="Bật/tắt âm thanh">${session.sfxEnabled === false ? "🔇" : "🔊"}</button>
            ${
              isHostViewer
                ? `<button type="button" class="sp-mini-btn sp-icon-btn" data-sp-action="new_game" data-sp-sid="${sid}" aria-label="Chơi ván mới" title="Chơi ván mới">🔄</button>`
                : ""
            }
          </div>
        </div>
        <div class="sp-flight-row">
          <div class="sp-flight-track" aria-label="Lộ trình bay">${trackHtml}</div>
          <div class="sp-status-badges">${flagsHtml.join("")}</div>
        </div>
      </div>
    `;
  }

  function renderCommandHeroHtml(session, my, ctx, esc) {
    if (!my) return { heroHtml: "", ribbonHtml: "" };
    const sid = esc(session.id);
    const role = ROLES[my.roleId] || ROLES.decoy;
    const is4t = my.faction === "4T";
    const isNeutral = my.faction === "NEUTRAL";
    const frontArt = esc(resolveArt(role.id, ctx));
    const backArt = esc(resolveArt("back", ctx));
    const heroFlippedCls = session.roleCardFlipped ? " is-flipped" : "";
    const shortFaction = is4t ? "4T" : isNeutral ? "Trung Lập" : "HPH";

    const statusTags = [];
    if (my.maxHp > 1) statusTags.push(`<span class="sp-tag is-hp">❤️ ${my.hp}/${my.maxHp}</span>`);
    if (my.bittenByFenrir) statusTags.push(`<span class="sp-tag is-4t">🐺 4T</span>`);
    if (!my.alive) statusTags.push(`<span class="sp-tag is-warn">👻</span>`);
    if (my.alive && my.silencedSkillRound === session.round && !isImmuneToSilence(my)) statusTags.push(`<span class="sp-tag is-warn">🤫</span>`);
    if (my.alive && my.silencedVoteRound === session.round && !isImmuneToSilence(my)) statusTags.push(`<span class="sp-tag is-warn">🍬</span>`);

    const heroHtml = `
      <div class="sp-cmd-hero">
        <button type="button" class="sp-tarot-3d sp-cmd-card${heroFlippedCls}" data-sp-action="flip_role_card" data-sp-sid="${sid}" aria-pressed="${session.roleCardFlipped ? "true" : "false"}" title="Bấm để lật lá Tarot 3D" aria-label="Lật lá Tarot ${esc(role.name)}">
          <span class="sp-tarot-inner">
            <span class="sp-tarot-face">
              <img src="${frontArt}" alt="${esc(role.name)}" loading="lazy" decoding="async" />
            </span>
            <span class="sp-tarot-face is-back">
              <img src="${backArt}" alt="Mặt lưng 7 Potters" loading="lazy" decoding="async" />
            </span>
          </span>
        </button>
        <div class="sp-cmd-id">
          <div class="sp-cmd-name-row">
            <span class="sp-cmd-role-name">${esc(role.icon)} ${esc(role.short)}</span>
            <button type="button" class="sp-mini-btn sp-icon-btn sp-cmd-info-btn ${session.showRoleCard ? "is-active" : ""}" data-sp-action="toggle_role" data-sp-sid="${sid}" aria-pressed="${session.showRoleCard ? "true" : "false"}" aria-label="Xem chi tiết kỹ năng vai trò" title="Xem chi tiết kỹ năng">ℹ️</button>
          </div>
          <div class="sp-cmd-meta-row">
            <span class="sp-faction-tag ${is4t ? "is-4t" : isNeutral ? "is-neutral" : ""}">${shortFaction}</span>
            ${statusTags.join("")}
          </div>
        </div>
      </div>
    `;

    const ribbonParts = [];
    if (is4t) {
      const allies = session.players.filter((p) => p.faction === "4T" && p.id !== my.id);
      if (allies.length) {
        ribbonParts.push(
          `<span class="sp-ribbon-allies">🐍 ${allies
            .map((a) => `<span class="sp-ally-chip">${esc(a.icon)} ${esc(a.name)} · ${esc(ROLES[a.roleId].short)}${a.alive ? "" : " 💀"}</span>`)
            .join("")}</span>`
        );
      }
    }
    const intelLines = Array.isArray(my.knownIntel) ? my.knownIntel.slice() : [];
    if (is4t && session.flags && session.flags.evilIntel && Array.isArray(session.flags.evilIntel.sharedLogs)) {
      for (let i = 0; i < session.flags.evilIntel.sharedLogs.length; i++) {
        const entry = session.flags.evilIntel.sharedLogs[i];
        if (!intelLines.includes(entry)) intelLines.push(entry);
      }
    }
    if (intelLines.length > 0) {
      const latest = intelLines.slice(-2).map((ln) => esc(ln)).join(" · ");
      ribbonParts.push(`<span class="sp-ribbon-intel"><strong>📜</strong> ${latest}</span>`);
    }

    const ribbonHtml = ribbonParts.length ? `<div class="sp-cmd-ribbon">${ribbonParts.join("")}</div>` : "";
    return { heroHtml, ribbonHtml };
  }

  function renderComposerHtml(session, my, ctx, esc) {
    const sid = esc(session.id);
    const { heroHtml, ribbonHtml } = renderCommandHeroHtml(session, my, ctx, esc);

    const flags = (session && session.flags) || {};
    // INTERRUPT PRIORITY (MUNDUNGUS_SWAP / TONKS_MORPH) — owner-only & no living-role leak!
    if (session.pendingInterrupt) {
      const intr = session.pendingInterrupt;
      const isOwner = Boolean(my && my.id === intr.playerId);
      if (!isOwner) {
        return `
          <div class="sp-composer is-interrupt">
            <div class="sp-cmd-grid">
              ${heroHtml}
              <div class="sp-cmd-main">
                <div class="sp-prompt"><span>⏳ Đang chờ một phù thủy thực hiện <strong>can thiệp khẩn cấp</strong>...</span></div>
              </div>
            </div>
            ${ribbonHtml}
          </div>
        `;
      }
      const candBtns = (intr.candidates || [])
        .map((cid) => {
          const cp = getPlayer(session, cid);
          if (!cp) return "";
          const canSeeCandRole = !cp.alive || cp.revealedRole || (my.faction === "4T" && cp.faction === "4T");
          const roleTag =
            intr.type === "TONKS_MORPH" && canSeeCandRole ? ` · ${ROLES[cp.roleId].icon} ${ROLES[cp.roleId].short}` : "";
          return `<button type="button" class="sp-pill ${intr.type === "MUNDUNGUS_SWAP" ? "is-danger" : "is-purple"}" data-sp-action="resolve_interrupt" data-target="${esc(cp.id)}" data-sp-sid="${sid}">${esc(cp.icon)} ${esc(cp.name)}${esc(roleTag)}</button>`;
        })
        .join("");
      return `
        <div class="sp-composer is-interrupt">
          <div class="sp-cmd-grid">
            ${heroHtml}
            <div class="sp-cmd-main">
              <div class="sp-prompt"><span><strong>${esc(intr.reason)}</strong></span></div>
              <div class="sp-pills">${candBtns}</div>
            </div>
          </div>
          ${ribbonHtml}
        </div>
      `;
    }

    // END PHASE
    if (session.phase === "end") {
      const isHostViewer = Boolean(my && my.id === session.myId);
      const humanWon = Boolean(my && isPlayerWinner(session, my, session.winnerFaction, flags.umbridgeCoWinnerIds));
      return `
        <div class="sp-composer">
          <div class="sp-reward-banner ${humanWon ? "" : "is-loss"}">${esc(formatViewerRewardSummary(session, my))}</div>
          <div class="sp-pills">
            ${isHostViewer ? `<button type="button" class="sp-pill is-gold" data-sp-action="new_game" data-sp-sid="${sid}">🔄 Chơi Ván Mới</button>` : ""}
            <button type="button" class="sp-pill is-sky" data-sp-action="toggle_chronicle" data-sp-sid="${sid}">📜 ${session.showChronicle ? "Ẩn" : "Xem"} Biên Niên Sử</button>
            <button type="button" class="sp-pill is-emerald" data-sp-action="copy_chronicle" data-sp-sid="${sid}">${flags.chronicleCopied ? "✓ Đã sao chép!" : "📋 Sao chép"}</button>
            <button type="button" class="sp-pill" data-sp-action="toggle_review" data-sp-sid="${sid}">📦 Thu gọn thẻ vinh danh</button>
          </div>
        </div>
      `;
    }

    // SPECTATOR VIEWER (read-only — never sees secret roles, 4T chat, or action buttons)
    if (!my) {
      return `
        <div class="sp-composer">
          <div class="sp-cmd-grid">
            <div class="sp-cmd-main">
              <div class="sp-prompt"><span>👁️ <strong>Chế độ Khán Giả</strong> — đang theo dõi phi đội 7 Potters (chỉ xem).</span></div>
            </div>
          </div>
        </div>
      `;
    }

    const sel = getPlayer(session, session.selectedTargetId);
    const validTarget = sel && sel.alive ? sel : null;

    // GHOST VIEWER (With optional MOD HPVN 0.5 Ghost Vote!)
    if (!my.alive) {
      const canGhostVote = Boolean(session.ghostVoteEnabled && session.phase === "day" && validTarget);
      return `
        <div class="sp-composer">
          <div class="sp-cmd-grid">
            ${heroHtml}
            <div class="sp-cmd-main">
              <div class="sp-prompt"><span>👻 Bạn đã hóa <strong>Bóng Ma trên tầng mây</strong>${session.ghostVoteEnabled ? " (có 0.5 phiếu Ban Ngày!)" : " — theo dõi phi đội!"}</span></div>
              <div class="sp-pills">
                ${
                  session.phase === "night"
                    ? `<button type="button" class="sp-pill is-gold" data-sp-action="night_action" data-act="pass" data-sp-sid="${sid}">⏩ Qua Đêm ${session.round}</button>`
                    : `${
                        canGhostVote
                          ? `<button type="button" class="sp-pill is-purple" data-sp-action="vote" data-target="${esc(validTarget.id)}" data-sp-sid="${sid}">👻 Vote 0.5đ · ${esc(validTarget.name)}</button>`
                          : ""
                      }<button type="button" class="sp-pill is-gold" data-sp-action="resolve_day_votes" data-sp-sid="${sid}">⏩ Xem kết quả Tước Đũa</button>`
                }
                <button type="button" class="sp-pill is-emerald" data-sp-action="fast_finish" data-sp-sid="${sid}">⏭ Xem kết quả trận</button>
              </div>
            </div>
          </div>
          ${ribbonHtml}
        </div>
      `;
    }

    // NIGHT PHASE
    if (session.phase === "night") {
      const role = ROLES[my.roleId] || ROLES.decoy;
      const isSilenced = my.silencedSkillRound === session.round && !isImmuneToSilence(my);
      const isLuciusLocked = my.roleId === "voldemort" && flags.luciusLockRound === session.round;
      const canTargetSelf = Boolean(role.allowSelf);
      const targetOk = Boolean(validTarget && (canTargetSelf || validTarget.id !== my.id));
      const evilTargetOk = Boolean(targetOk && validTarget && validTarget.faction !== "4T");
      const targetName = targetOk ? validTarget.name : "chọn 1 người";
      const evilTargetName = evilTargetOk ? validTarget.name : "chọn mục tiêu HPH";
      const dumbledoreRepeat = my.roleId === "dumbledore" && validTarget && validTarget.id === my.lastProtectedTargetId;
      const dkActive = isHumanDoubleKillNight(session, my);
      const non4tAlive = alivePlayers(session).filter((p) => p.faction !== "4T");
      const sel2 = dkActive ? getPlayer(session, session.selectedSecondTargetId) : null;
      const secondOk = Boolean(sel2 && sel2.alive && sel2.faction !== "4T" && (!validTarget || sel2.id !== validTarget.id));
      const dkReady = !dkActive || (evilTargetOk && (non4tAlive.length < 2 || secondOk));

      if (isSilenced) {
        return `
          <div class="sp-composer">
            <div class="sp-cmd-grid">
              ${heroHtml}
              <div class="sp-cmd-main">
                <div class="sp-prompt"><span>🤫 Kỹ năng của bạn bị <strong>phong ấn</strong> trong Đêm ${session.round}!</span></div>
                <div class="sp-pills">
                  <button type="button" class="sp-pill is-gold" data-sp-action="night_action" data-act="pass" data-sp-sid="${sid}">⏩ Qua Đêm ${session.round}</button>
                </div>
              </div>
            </div>
            ${ribbonHtml}
          </div>
        `;
      }

      let extraRowHtml = "";
      if (dkActive && non4tAlive.length >= 2) {
        extraRowHtml = `
          <div class="sp-dk-row">
            <span class="sp-dk-label">🔥 Ám Sát Kép · Chọn mục tiêu 2:</span>
            ${non4tAlive
              .map((p) => {
                const isFirst = validTarget && p.id === validTarget.id;
                const isSec = secondOk && sel2.id === p.id;
                return `<button type="button" class="sp-dk-chip ${isSec ? "is-active" : ""}" data-sp-action="select_second_target" data-target="${esc(p.id)}" data-sp-sid="${sid}"${
                  isFirst ? " disabled" : ""
                }>${esc(p.icon)} ${esc(p.name)}${isFirst ? " (Đích 1)" : isSec ? " ✓" : ""}</button>`;
              })
              .join("")}
          </div>
        `;
      } else if (my.roleId === "lupin" && !my.lupinPotionUsed) {
        const fallen = deadPlayers(session);
        if (fallen.length) {
          extraRowHtml = `
            <div class="sp-dk-row is-revive-row">
              <span class="sp-dk-label">🌕 Thuốc Hồi Sinh (1 lần):</span>
              ${fallen
                .map(
                  (p) =>
                    `<button type="button" class="sp-dk-chip is-revive-chip" data-sp-action="night_action" data-act="lupin_revive" data-target="${esc(p.id)}" data-sp-sid="${sid}">💀 Hồi sinh ${esc(p.name)}</button>`
                )
                .join("")}
            </div>
          `;
        }
      }

      const pills = [];
      if (my.roleId === "voldemort") {
        const killBtnLabel = isLuciusLocked
          ? "🔒 Bị khóa (Lucius)"
          : !evilTargetOk
            ? "🚫 Không ám sát đồng minh 4T"
            : dkActive
              ? secondOk
                ? `💀 Ám Sát Kép · ${esc(validTarget.name)} & ${esc(sel2.name)}`
                : `💀 Ám Sát Kép · ${esc(evilTargetName)}`
              : `💀 Ám Sát · ${esc(evilTargetName)}`;
        pills.push(
          `<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill" data-target="${esc(evilTargetOk ? validTarget.id : "")}"${
            dkActive && secondOk ? ` data-target2="${esc(sel2.id)}"` : ""
          } data-sp-sid="${sid}"${!evilTargetOk || !dkReady || isLuciusLocked ? " disabled" : ""}>${killBtnLabel}</button>`
        );
        pills.push(`<button type="button" class="sp-pill" data-sp-action="night_action" data-act="abstain_kill" data-sp-sid="${sid}">🚫 Án Binh</button>`);
      } else if (my.roleId === "bellatrix") {
        pills.push(
          `<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>${evilTargetOk ? `💀 Đề Xuất Ám Sát · ${esc(evilTargetName)}` : "🚫 Chọn mục tiêu HPH"}</button>`
        );
        pills.push(`<button type="button" class="sp-pill" data-sp-action="night_action" data-act="abstain_kill" data-sp-sid="${sid}">🚫 Án Binh</button>`);
      } else if (my.roleId === "lucius") {
        pills.push(`<button type="button" class="sp-pill is-emerald" data-sp-action="night_action" data-act="lucius_spy" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>🐍 Soi Vai · ${esc(evilTargetName)}</button>`);
        pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>💀 Đề Xuất Ám Sát</button>`);
      } else if (my.roleId === "pettigrew") {
        pills.push(`<button type="button" class="sp-pill is-emerald" data-sp-action="night_action" data-act="pettigrew_sniff" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>🐀 Đánh Hơi · ${esc(evilTargetName)}</button>`);
        pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>💀 Đề Xuất Ám Sát</button>`);
      } else if (my.roleId === "fenrir") {
        const fenrirReady = session.round >= 2;
        const biteOk = Boolean(fenrirReady && evilTargetOk && validTarget.roleId !== "harry" && !my.fenrirBiteUsed);
        const biteLabel = my.fenrirBiteUsed
          ? "🐺 Đã Cắn"
          : !fenrirReady
            ? "🐺 Cắn Chuyển Hóa (Mở Đêm 2)"
            : `🐺 Cắn Chuyển Hóa · ${esc(evilTargetName)}`;
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="fenrir_bite" data-target="${esc(biteOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!biteOk ? " disabled" : ""}>${biteLabel}</button>`);
        pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>💀 Đề Xuất Ám Sát</button>`);
      } else if (my.roleId === "hermione") {
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="hermione_scan" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>📚 Soi Danh Tính · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Bay Hộ Tống · ${esc(targetName)}</button>`);
        }
      } else if (my.roleId === "arthur") {
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="arthur_scan" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🧭 Soi Phe · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Bay Hộ Tống · ${esc(targetName)}</button>`);
        }
      } else if (my.roleId === "dumbledore") {
        pills.push(`<button type="button" class="sp-pill is-gold" data-sp-action="night_action" data-act="dumbledore_protect" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk || dumbledoreRepeat ? " disabled" : ""}>${dumbledoreRepeat ? `🚫 Đã bảo vệ đêm trước` : `🧙 Bảo Vệ · ${esc(targetName)}`}</button>`);
      } else if (my.roleId === "snape") {
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="snape_guard" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🧪 Bọc Lót Sectumsempra · ${esc(targetName)}</button>`);
      } else if (my.roleId === "hagrid") {
        pills.push(`<button type="button" class="sp-pill is-gold" data-sp-action="night_action" data-act="hagrid_escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🏍️ Mô-tô Bảo Kê · ${esc(targetName)}</button>`);
      } else if (my.roleId === "kingsley") {
        if (my.faction !== "4T") {
          const rescueCd = my.kingsleyLastRescueRound === session.round - 1;
          pills.push(`<button type="button" class="sp-pill is-gold" data-sp-action="night_action" data-act="kingsley_rescue" data-sp-sid="${sid}">${rescueCd ? "🛡️ Tự Thủ (Hồi cứu 1 đêm)" : "🛡️ Chỉ Huy Ứng Cứu (100%)"}</button>`);
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>✈️ Đổi sang Hộ Tống · ${esc(targetName)}</button>`);
        }
      } else if (my.roleId === "fred") {
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="fred_candy" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🍬 Tặng Kẹo Ngất · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Hộ Tống</button>`);
        }
      } else if (my.roleId === "george") {
        const onCd = my.georgeLastPowderRound === session.round - 1;
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="george_powder" data-sp-sid="${sid}"${onCd ? " disabled" : ""}>${onCd ? "⏳ Nghỉ 1 đêm" : "🌑 Rải Khói Peru (SULK)"}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Hộ Tống · ${esc(targetName)}</button>`);
        }
      } else if (my.roleId === "bill") {
        pills.push(`<button type="button" class="sp-pill is-emerald" data-sp-action="night_action" data-act="bill_cleanse" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🔑 Phá Bùa · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk || validTarget.id === my.id ? " disabled" : ""}>🛡️ Hộ Tống</button>`);
        }
      } else if (my.roleId === "fleur") {
        pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="fleur_sword" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>⚔️ Chém Kiếm · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Hộ Tống</button>`);
        }
      } else if (my.roleId === "mcgonagall") {
        pills.push(`<button type="button" class="sp-pill is-gold" data-sp-action="night_action" data-act="mcgonagall_shield" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🐈 Hóa Mèo Bọc Lót · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Hộ Tống</button>`);
        }
      } else if (my.roleId === "neville") {
        pills.push(`<button type="button" class="sp-pill is-emerald" data-sp-action="night_action" data-act="neville_awaken" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🗡️ Thức Tỉnh · ${esc(targetName)}</button>`);
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk || validTarget.id === my.id ? " disabled" : ""}>🛡️ Hộ Tống</button>`);
        }
      } else if (my.roleId === "draco") {
        if (!my.dracoPledged) {
          if (session.round >= 2) {
            pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="draco_pledge_hph" data-sp-sid="${sid}">🦅 Đầu Quân HPH</button>`);
            pills.push(`<button type="button" class="sp-pill is-emerald" data-sp-action="night_action" data-act="draco_pledge_4t" data-sp-sid="${sid}">🐍 Đầu Quân 4T</button>`);
          } else {
            pills.push(`<button type="button" class="sp-pill" disabled>⚖️ Quan sát Đêm 1 (Chọn phe từ Đêm 2)</button>`);
          }
        } else if (my.faction === "4T") {
          pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>💀 Đề Xuất Ám Sát · ${esc(evilTargetName)}</button>`);
        } else {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Bay Hộ Tống · ${esc(targetName)}</button>`);
        }
      } else if (my.roleId === "umbridge") {
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="umbridge_decree" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>📜 Ban Sắc Lệnh · ${esc(targetName)}</button>`);
      } else if (my.roleId === "decoy") {
        if (my.faction !== "4T") {
          pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Bay Hộ Tống · ${esc(targetName)}</button>`);
        }
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="decoy_seal" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk || my.decoySealUsed ? " disabled" : ""}>${my.decoySealUsed ? "🪞 Đã Lộ Diện" : `🪞 Lộ Diện Phong Ấn · ${esc(targetName)}`}</button>`);
      } else if (my.roleId === "jester") {
        pills.push(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="pass" data-sp-sid="${sid}">🃏 Ẩn Mình Chờ Ngày</button>`);
      } else if (my.faction === "4T") {
        pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>💀 Đề Xuất Ám Sát · ${esc(evilTargetName)}</button>`);
      } else {
        pills.push(`<button type="button" class="sp-pill is-sky" data-sp-action="night_action" data-act="escort" data-target="${esc(targetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!targetOk ? " disabled" : ""}>🛡️ Bay Hộ Tống · ${esc(targetName)}</button>`);
      }

      // Any HPH role converted to 4T by Fenrir ALWAYS gets the 4T kill_vote button too!
      if (my.faction === "4T" && my.roleId !== "voldemort" && !pills.some((p) => p.includes('data-act="kill_vote"'))) {
        pills.push(`<button type="button" class="sp-pill is-danger" data-sp-action="night_action" data-act="kill_vote" data-target="${esc(evilTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!evilTargetOk ? " disabled" : ""}>💀 Đề Xuất Ám Sát · ${esc(evilTargetName)}</button>`);
      }

      // Lupin dead-seat primary revive button when a dead seat is selected on the grid
      const lupinDeadSelected = my.roleId === "lupin" && !my.lupinPotionUsed && sel && !sel.alive ? sel : null;
      if (lupinDeadSelected) {
        pills.unshift(`<button type="button" class="sp-pill is-purple" data-sp-action="night_action" data-act="lupin_revive" data-target="${esc(lupinDeadSelected.id)}" data-sp-sid="${sid}">🌕 Hồi Sinh · ${esc(lupinDeadSelected.name)}</button>`);
      }

      pills.push(`<button type="button" class="sp-pill" data-sp-action="night_action" data-act="pass" data-sp-sid="${sid}">⏩ Qua Đêm</button>`);

      const headerTargetText = lupinDeadSelected
        ? `💀 ${lupinDeadSelected.name} (Hồi sinh)`
        : targetOk
          ? `${validTarget.icon} ${validTarget.name}`
          : "Chưa chọn";

      return `
        <div class="sp-composer">
          <div class="sp-cmd-grid">
            ${heroHtml}
            <div class="sp-cmd-main">
              <div class="sp-prompt">
                <span>🌙 <strong>Đêm ${session.round}</strong> · Chọn ghế bên dưới rồi thi triển:</span>
                <span>🎯 <strong>${esc(headerTargetText)}${dkActive && secondOk ? ` · 🔥 ${esc(sel2.icon)} ${esc(sel2.name)}` : ""}</strong></span>
              </div>
              ${extraRowHtml}
              <div class="sp-pills">${pills.join("")}</div>
            </div>
          </div>
          ${ribbonHtml}
        </div>
      `;
    }

    // DAY PHASE
    const voteTargetOk = Boolean(validTarget && validTarget.id !== my.id);
    const voteTargetName = voteTargetOk ? validTarget.name : "chọn 1 người";
    const voteSilenced = my.silencedVoteRound === session.round && !isImmuneToSilence(my);
    const canMoodyShoot =
      my.roleId === "moody" && !my.moodyUsed && my.silencedSkillRound !== session.round && voteTargetOk;
    const moodyBtnHtml =
      my.roleId === "moody" && !my.moodyUsed
        ? `<button type="button" class="sp-pill is-danger" data-sp-action="moody_shoot" data-target="${esc(voteTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!canMoodyShoot ? " disabled" : ""}>👁️ Bắn Ngay · ${esc(voteTargetName)}</button>`
        : "";

    const dayButtons = voteSilenced
      ? `${moodyBtnHtml}<button type="button" class="sp-pill is-gold" data-sp-action="resolve_day_votes" data-sp-sid="${sid}">🍬 Bị mất phiếu · Xem kết quả biểu quyết</button>`
      : `<button type="button" class="sp-pill is-gold" data-sp-action="vote" data-target="${esc(voteTargetOk ? validTarget.id : "")}" data-sp-sid="${sid}"${!voteTargetOk ? " disabled" : ""}>⚡ Tước Đũa · ${esc(voteTargetName)}</button>${moodyBtnHtml}<button type="button" class="sp-pill" data-sp-action="vote" data-target="ABSTAIN" data-sp-sid="${sid}">⏭ Bỏ phiếu trắng</button>`;

    return `
      <div class="sp-composer">
        <div class="sp-cmd-grid">
          ${heroHtml}
          <div class="sp-cmd-main">
            <div class="sp-prompt">
              <span>☀️ <strong>Ngày ${session.round}</strong> · Chọn ghế bên dưới để Tước Đũa:</span>
              <span>🎯 <strong>${esc(voteTargetOk ? `${validTarget.icon} ${validTarget.name}` : "Chưa chọn")}</strong></span>
            </div>
            <div class="sp-pills">${dayButtons}</div>
          </div>
        </div>
        ${ribbonHtml}
      </div>
    `;
  }

  function renderSetupDrawerHtml(session, ctx, esc) {
    if (!session.showSetup) return "";
    const sid = esc(session.id);
    const bal = getBalanceSpec(session.playerCount);
    const maxEvil = getMaxEvilCount(session.playerCount);
    const actualEvil = session.evilCount != null ? session.evilCount : session.players.filter((p) => p.faction === "4T").length;
    const actualNonEvil = Math.max(0, session.playerCount - actualEvil);
    const deck = Array.isArray(session.customRoleIds) ? session.customRoleIds : DEFAULT_CUSTOM_DECK;

    const decCount = Math.max(4, session.playerCount - 1);
    const incCount = Math.min(15, session.playerCount + 1);
    const decEvil = Math.max(1, actualEvil - 1);
    const incEvil = Math.min(maxEvil, actualEvil + 1);
    const presets = [6, 8, 12, 15];

    const modeTabs = `
      <div class="sp-mode-tabs" role="group" aria-label="Chế độ chơi">
        <button type="button" class="sp-mini-btn ${session.gameMode === "CLASSIC" ? "is-active" : ""}" data-sp-action="set_mode" data-mode="CLASSIC" data-sp-sid="${sid}" aria-pressed="${session.gameMode === "CLASSIC" ? "true" : "false"}">⚡ Cổ Điển (22)</button>
        <button type="button" class="sp-mini-btn ${session.gameMode === "MOD_HPVN" ? "is-active" : ""}" data-sp-action="set_mode" data-mode="MOD_HPVN" data-sp-sid="${sid}" aria-pressed="${session.gameMode === "MOD_HPVN" ? "true" : "false"}">🎲 MOD HPVN (27)</button>
        <button type="button" class="sp-mini-btn ${session.gameMode === "CUSTOM" ? "is-active" : ""}" data-sp-action="set_mode" data-mode="CUSTOM" data-sp-sid="${sid}" aria-pressed="${session.gameMode === "CUSTOM" ? "true" : "false"}">🃏 Tùy Biến (${deck.length} lá)</button>
      </div>
    `;

    const evilCardBody =
      session.gameMode === "CUSTOM"
        ? `<div class="sp-count-meta">Chỉnh theo các lá 4T bạn chọn bên dưới (đang có <strong>${actualEvil}</strong> 4T / ${session.playerCount}p)</div>`
        : `<div class="sp-setup-card-row">
            <div class="sp-stepper">
              <button type="button" class="sp-mini-btn sp-icon-btn" data-sp-action="set_evil_count" data-evil="${decEvil}" data-sp-sid="${sid}"${actualEvil <= 1 ? " disabled" : ""} aria-label="Giảm số Tử Thần Thực Tử">−</button>
              <span class="sp-setup-val">${actualEvil} 4T</span>
              <button type="button" class="sp-mini-btn sp-icon-btn" data-sp-action="set_evil_count" data-evil="${incEvil}" data-sp-sid="${sid}"${actualEvil >= maxEvil ? " disabled" : ""} aria-label="Tăng số Tử Thần Thực Tử">+</button>
            </div>
            <div class="sp-setup-presets">
              <button type="button" class="sp-mini-btn ${session.customEvilCount == null ? "is-active" : ""}" data-sp-action="set_evil_count" data-evil="auto" data-sp-sid="${sid}" aria-pressed="${session.customEvilCount == null ? "true" : "false"}">Tự động (${bal.evil})</button>
              <span class="sp-count-meta">Tối đa ${maxEvil} 4T</span>
            </div>
          </div>`;

    const setupGrid = `
      <div class="sp-setup-grid">
        <div class="sp-setup-card">
          <span class="sp-setup-label">👥 Số người chơi (4–15)</span>
          <div class="sp-setup-card-row">
            <div class="sp-stepper">
              <button type="button" class="sp-mini-btn sp-icon-btn" data-sp-action="set_count" data-count="${decCount}" data-sp-sid="${sid}"${session.playerCount <= 4 ? " disabled" : ""} aria-label="Giảm số người chơi">−</button>
              <span class="sp-setup-val">${session.playerCount}p</span>
              <button type="button" class="sp-mini-btn sp-icon-btn" data-sp-action="set_count" data-count="${incCount}" data-sp-sid="${sid}"${session.playerCount >= 15 ? " disabled" : ""} aria-label="Tăng số người chơi">+</button>
            </div>
            <div class="sp-setup-presets">
              ${presets
                .map(
                  (n) =>
                    `<button type="button" class="sp-mini-btn ${session.playerCount === n ? "is-active" : ""}" data-sp-action="set_count" data-count="${n}" data-sp-sid="${sid}" aria-pressed="${session.playerCount === n ? "true" : "false"}">${n}p</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="sp-setup-card">
          <span class="sp-setup-label">🐍 Tử Thần Thực Tử (4T)</span>
          ${evilCardBody}
        </div>
      </div>
    `;

    const modOpts =
      session.gameMode === "MOD_HPVN"
        ? `
          <div class="sp-setup-row">
            <button type="button" class="sp-mini-btn ${session.chaosEventsEnabled ? "is-active" : ""}" data-sp-action="toggle_chaos" data-sp-sid="${sid}" aria-pressed="${session.chaosEventsEnabled ? "true" : "false"}">${session.chaosEventsEnabled ? "✓" : "○"} Biến Cố Chaos</button>
            <button type="button" class="sp-mini-btn ${session.ghostVoteEnabled ? "is-active" : ""}" data-sp-action="toggle_ghost_vote" data-sp-sid="${sid}" aria-pressed="${session.ghostVoteEnabled ? "true" : "false"}">${session.ghostVoteEnabled ? "✓" : "○"} Bóng Ma Vote 0.5đ</button>
          </div>
        `
        : "";

    const hphPct = Math.round((actualNonEvil / session.playerCount) * 100);
    const evilPct = 100 - hphPct;
    const balanceDesc =
      session.customEvilCount == null && session.gameMode !== "CUSTOM"
        ? bal.desc
        : `${actualEvil} 4T vs ${actualNonEvil} HPH/Trung Lập · ${session.totalStages} Chặng bay${session.playerCount >= 12 ? " · Phục Kích Kép Chặng 3" : ""}${actualEvil >= 5 ? " · 2× Khói Peru" : ""}`;
    const balanceBar = `
      <div class="sp-balance-wrap">
        <div class="sp-balance-label"><span>⚖️ Cân bằng ${session.playerCount}p: ${esc(balanceDesc)}</span><span>${hphPct}% HPH · ${evilPct}% 4T</span></div>
        <div class="sp-balance-bar">
          <span class="sp-bal-hph" style="width:${hphPct}%"></span>
          <span class="sp-bal-4t" style="width:${evilPct}%"></span>
        </div>
      </div>
    `;

    let customPickerHtml = "";
    if (session.gameMode === "CUSTOM") {
      const deckEvil = deck.filter((id) => ROLES[id] && ROLES[id].faction === "4T").length;
      const deckNonEvil = deck.length - deckEvil;
      const deckValid = deck.length >= 4 && deckEvil >= 1 && deckEvil < deckNonEvil;
      const chips = ROLE_IDS.map((rid) => {
        const r = ROLES[rid];
        const locked = rid === "harry" || rid === "voldemort";
        const active = deck.includes(rid);
        return `<button type="button" class="sp-deck-chip ${active ? "is-active" : ""} ${r.faction === "4T" ? "is-4t" : r.faction === "NEUTRAL" ? "is-neutral" : ""}" data-sp-action="toggle_custom_role" data-role="${rid}" data-sp-sid="${sid}" aria-pressed="${active ? "true" : "false"}"${locked ? " disabled" : ""}>${r.icon} ${esc(r.short)}${locked ? " 🔒" : ""}</button>`;
      }).join("");
      customPickerHtml = `
        <div class="sp-custom-wrap">
          <div class="sp-setup-label">Chọn lá bài cho Bộ Tùy Biến (khóa Harry & Voldemort · bấm "Áp dụng" để chia lại):</div>
          <div class="sp-deck-grid">${chips}</div>
          ${!deckValid ? `<div class="sp-ward-alert">⚠️ Cần ≥ 4 lá và số 4T (${deckEvil}) &lt; phe đối kháng (${deckNonEvil})!</div>` : ""}
          <div class="sp-setup-row">
            <button type="button" class="sp-pill is-gold" data-sp-action="apply_custom_deck" data-sp-sid="${sid}"${!deckValid ? " disabled" : ""}>✨ Áp dụng Bộ Bài (${deck.length} người · ${deckEvil} 4T)</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="sp-setup">
        ${modeTabs}
        ${setupGrid}
        ${modOpts}
        ${balanceBar}
        ${customPickerHtml}
      </div>
    `;
  }

  function renderRoleCardHtml(session, my, ctx, esc) {
    if (!session.showRoleCard || !my) return "";
    const sid = esc(session.id);
    const role = ROLES[my.roleId] || ROLES.decoy;
    const is4t = my.faction === "4T";
    const isNeutral = my.faction === "NEUTRAL";
    const cardCls = ["sp-role-card", is4t ? "is-4t" : "", isNeutral ? "is-neutral" : "", !my.alive ? "is-dead" : ""]
      .filter(Boolean)
      .join(" ");
    const frontArt = esc(resolveArt(role.id, ctx));
    const backArt = esc(resolveArt("back", ctx));
    const heroFlippedCls = session.roleCardFlipped ? " is-flipped" : "";

    let alliesHtml = "";
    if (is4t) {
      const allies = session.players.filter((p) => p.faction === "4T" && p.id !== my.id);
      if (allies.length) {
        alliesHtml = `
          <div class="sp-allies-line">
            <span>🐍 Đồng minh 4T:</span>
            ${allies
              .map(
                (a) =>
                  `<span class="sp-ally-chip"><img class="sp-ally-thumb" src="${esc(resolveArt(a.roleId, ctx))}" alt="${esc(ROLES[a.roleId].short)}" loading="lazy" decoding="async" /> ${esc(a.icon)} ${esc(a.name)} · ${esc(ROLES[a.roleId].short)}${a.alive ? "" : " 💀"}</span>`
              )
              .join("")}
          </div>
        `;
      }
    }

    let intelHtml = "";
    const intelLines = Array.isArray(my.knownIntel) ? my.knownIntel.slice() : [];
    if (is4t && session.flags && session.flags.evilIntel && Array.isArray(session.flags.evilIntel.sharedLogs)) {
      for (let i = 0; i < session.flags.evilIntel.sharedLogs.length; i++) {
        const entry = session.flags.evilIntel.sharedLogs[i];
        if (!intelLines.includes(entry)) intelLines.push(entry);
      }
    }
    if (intelLines.length > 0) {
      intelHtml = `
        <div class="sp-intel-box">
          <strong>${is4t ? "📜 Mật Báo Phe 4T:" : "📜 Mật Báo Của Bạn:"}</strong>
          ${intelLines.slice(-4).map((line) => `<div>${esc(line)}</div>`).join("")}
        </div>
      `;
    }

    const statusTags = [];
    if (my.maxHp > 1) statusTags.push(`<span class="sp-tag is-hp">❤️ ${my.hp}/${my.maxHp} HP</span>`);
    if (my.bittenByFenrir) statusTags.push(`<span class="sp-tag is-4t">🐺 Bị cắn → 4T</span>`);
    if (!my.alive) statusTags.push(`<span class="sp-tag is-warn">👻 Bóng Ma</span>`);
    if (my.alive && my.silencedSkillRound === session.round && !isImmuneToSilence(my)) statusTags.push(`<span class="sp-tag is-warn">🤫 Phong ấn</span>`);
    if (my.alive && my.silencedVoteRound === session.round && !isImmuneToSilence(my)) statusTags.push(`<span class="sp-tag is-warn">🍬 Mất phiếu</span>`);

    return `
      <div class="${cardCls}">
        <div class="sp-role-layout">
          <button type="button" class="sp-tarot-3d sp-hero-card${heroFlippedCls}" data-sp-action="flip_role_card" data-sp-sid="${sid}" title="Bấm để lật thử lá Tarot 3D" aria-label="Lật lá Tarot ${esc(role.name)}">
            <span class="sp-tarot-inner">
              <span class="sp-tarot-face">
                <img src="${frontArt}" alt="${esc(role.name)}" loading="lazy" decoding="async" />
                <span class="sp-tarot-cap"><span class="sp-tarot-name">${esc(role.short)}</span></span>
              </span>
              <span class="sp-tarot-face is-back">
                <img src="${backArt}" alt="Mặt lưng 7 Potters" loading="lazy" decoding="async" />
                <span class="sp-tarot-cap"><span class="sp-tarot-name">Ẩn Vai</span></span>
              </span>
            </span>
          </button>
          <div class="sp-role-body">
            <div class="sp-role-head">
              <div class="sp-role-identity">
                <span class="sp-role-emblem" aria-hidden="true">${role.icon}</span>
                <span class="sp-role-name">${esc(role.name)}</span>
                <span class="sp-faction-tag ${is4t ? "is-4t" : isNeutral ? "is-neutral" : ""}">${factionFullLabel(my.faction)}</span>
                ${statusTags.join("")}
              </div>
            </div>
            <div class="sp-role-desc">${esc(role.summary)}</div>
            ${alliesHtml}
            ${intelHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderWeasleyHtml(session, my, esc) {
    if (!session.showWeasley) return "";
    const sid = esc(session.id);
    const sel = getPlayer(session, session.selectedTargetId);
    const selLabel = sel && sel.alive && sel.id !== (my && my.id) ? `${sel.icon} ${sel.name}` : "Chưa chọn mục tiêu";

    const itemsHtml = Object.keys(WEASLEY_ITEMS)
      .map((itemId) => {
        const spec = WEASLEY_ITEMS[itemId];
        const slot = session.weasleyChest[itemId];
        const charges = slot.charges !== undefined ? slot.charges : slot.used ? 0 : 1;
        const maxC = slot.maxCharges || 1;
        const phaseBlocked = spec.nightOnly && session.phase !== "night";
        const targetMissing = spec.needsTarget && (!sel || !sel.alive || (my && sel.id === my.id));
        const disabled =
          session.phase === "end" ||
          Boolean(session.pendingInterrupt) ||
          !my ||
          !my.alive ||
          charges <= 0 ||
          (my.faction !== "4T" && (phaseBlocked || targetMissing));
        return `
          <button type="button" class="sp-item-btn" data-sp-action="use_item" data-item="${itemId}" data-target="${esc(sel ? sel.id : "")}" data-sp-sid="${sid}"${disabled ? " disabled" : ""}>
            <span class="sp-item-name">${spec.icon} ${esc(spec.name)} (${charges}/${maxC})</span>
            <span class="sp-item-sub">${esc(spec.sub)}</span>
          </button>
        `;
      })
      .join("");

    const flags = (session && session.flags) || {};
    const wardHtml = flags.lastWardRejection
      ? `<div class="sp-ward-alert">${esc(flags.lastWardRejection)}</div>`
      : "";

    return `
      <div class="sp-weasley">
        <div class="sp-weasley-head">
          <span>🎁 Rương Bảo Bối Weasley (Chung Phe HPH · Bùa Chống Trộm 4T)</span>
          <span class="sp-weasley-note">🎯 Mục tiêu: ${esc(selLabel)}</span>
        </div>
        <div class="sp-weasley-items">${itemsHtml}</div>
        ${wardHtml}
      </div>
    `;
  }

  function renderRulesHtml(session, ctx, esc) {
    if (!session.showRules) return "";
    const codexHtml = ROLE_IDS.map((rId) => {
      const r = ROLES[rId];
      const art = esc(resolveArt(rId, ctx));
      return `
        <div class="sp-codex-item ${r.faction === "4T" ? "is-4t" : r.faction === "NEUTRAL" ? "is-neutral" : "is-hph"}">
          <img class="sp-codex-thumb" src="${art}" alt="${esc(r.name)}" loading="lazy" decoding="async" />
          <div class="sp-codex-meta">
            <strong>${r.icon} ${esc(r.short)}</strong>
            <span>${esc(r.title)}${r.set === "MOD_HPVN" ? " · MOD" : ""}</span>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="sp-rules">
        <div class="sp-codex-head">🃏 Đủ 27 Lá Tarot 7 Potters (22 Cổ Điển + 5 MOD HPVN)</div>
        <div class="sp-codex-grid">${codexHtml}</div>
        <div class="sp-rules-grid">
          <div>
            <strong>🏆 Điều Kiện Thắng:</strong><br />
            • <strong>🦅 HPH:</strong> Harry sống chạm Hang Sóc (Chặng ${session.totalStages}) <em>hoặc</em> hạ Voldemort.<br />
            • <strong>🐍 4T:</strong> Hạ Harry thật <em>hoặc</em> áp đảo quân số (4T ≥ đối kháng).<br />
            • <strong>🃏 Jester (MOD):</strong> Bị Tước Đũa Ban Ngày = thắng ngay!
          </div>
          <div>
            <strong>🛡️ Thứ Tự Giải Quyết Ban Đêm:</strong><br />
            1. Khói Peru (Rương/George) → 2. Dumbledore → 3. Snape Sectumsempra → 4. McGonagall / Chaos → 5. Kingsley Phản Đòn 100% → 6. Chặng 1-2 Né Đòn → 7. Tia Lửa Vàng → 8. Hagrid (2❤️) → 9. Hộ Tống → 10. Ron Xả Thân → 11. Mundungus/Tonks Interrupt → Fleur/Fenrir/Kingsley Cứu/Lupin Hồi Sinh.
          </div>
        </div>
      </div>
    `;
  }

  function renderChronicleHtml(session, esc) {
    if (!session.showChronicle || session.phase !== "end") return "";
    const flags = (session && session.flags) || {};
    const lines =
      Array.isArray(session.chronicleLines) && session.chronicleLines.length
        ? session.chronicleLines
        : generateChronicle(session);
    return `
      <div class="sp-chronicle">
        <div class="sp-chronicle-head">
          <span>📜 Biên Niên Sử Chiến Trường</span>
          <button type="button" class="sp-mini-btn is-active" data-sp-action="copy_chronicle" data-sp-sid="${esc(session.id)}">${flags.chronicleCopied ? "✓ Đã sao chép!" : "📋 Sao chép"}</button>
        </div>
        <pre class="sp-chronicle-pre">${esc(lines.join("\n"))}</pre>
      </div>
    `;
  }

  function renderSeatsHtml(session, my, ctx, esc) {
    const sid = esc(session.id);
    const myIs4t = Boolean(my && my.faction === "4T");
    const colCls =
      session.playerCount === 4
        ? "is-cols-4"
        : session.playerCount === 5 || session.playerCount === 6 || session.playerCount === 9
          ? "is-cols-3"
          : session.playerCount === 10 || session.playerCount >= 13
            ? "is-cols-5"
            : "is-cols-4";
    const gridCls = `sp-seats ${colCls}`;
    const backArt = esc(resolveArt("back", ctx));
    const lupinCanPickDead = Boolean(my && my.alive && my.roleId === "lupin" && !my.lupinPotionUsed && session.phase === "night");

    const voteCounts = {};
    if (session.votes) {
      Object.keys(session.votes).forEach((vid) => {
        const t = session.votes[vid];
        if (t && t !== "ABSTAIN") voteCounts[t] = (voteCounts[t] || 0) + 1;
      });
    }
    if (session.ghostVotes) {
      Object.keys(session.ghostVotes).forEach((vid) => {
        const t = session.ghostVotes[vid];
        if (t && t !== "ABSTAIN") voteCounts[t] = (voteCounts[t] || 0) + 0.5;
      });
    }

    const isHostViewer = Boolean(my && my.id === session.myId);
    const dkActive = isHostViewer && isHumanDoubleKillNight(session, my);
    const seatsHtml = session.players
      .map((p) => {
        const isSelf = my && p.id === my.id;
        const isSelected = isHostViewer && session.selectedTargetId === p.id && session.phase !== "end" && (p.alive || lupinCanPickDead);
        const isSelectedSecond = dkActive && session.selectedSecondTargetId === p.id && p.alive && p.faction !== "4T";
        const showRole = isSelf || p.revealedRole || session.phase === "end" || (myIs4t && p.faction === "4T");
        const role = ROLES[p.roleId] || ROLES.decoy;
        const seatArt = showRole ? esc(resolveArt(role.id, ctx)) : backArt;

        const cls = [
          "sp-seat",
          isSelf ? "is-self" : "",
          !isSelf && myIs4t && p.faction === "4T" && p.alive ? "is-ally-4t" : "",
          isSelected ? "is-selected" : "",
          isSelectedSecond ? "is-selected-second" : "",
          !p.alive ? "is-dead" : "",
          !p.alive && lupinCanPickDead ? "is-revivable" : "",
        ]
          .filter(Boolean)
          .join(" ");

        const badges = [];
        if (isSelected) badges.push(`<span class="sp-tag is-target">${dkActive ? "🎯 Đích 1" : "🎯 Chọn"}</span>`);
        if (isSelectedSecond) badges.push(`<span class="sp-tag is-target2">🔥 Đích 2</span>`);
        if (showRole) {
          badges.push(
            `<span class="sp-tag ${p.faction === "4T" ? "is-4t" : p.faction === "NEUTRAL" ? "is-neutral" : "is-hph"}">${role.icon} ${esc(role.short)}</span>`
          );
        }

        if (p.alive && p.maxHp > 1 && (isSelf || p.hp < p.maxHp)) badges.push(`<span class="sp-tag is-hp">❤️ ${p.hp}/${p.maxHp}</span>`);
        if (p.alive && p.ratEscaped) badges.push(`<span class="sp-tag is-warn">🐀 Chuột</span>`);
        const canSeeSkillSilence = isSelf || session.phase === "end" || (myIs4t && p.faction === "4T");
        const canSeeVoteSilence = isSelf || session.phase === "end";
        if (p.alive && canSeeSkillSilence && p.silencedSkillRound === session.round && !isImmuneToSilence(p)) badges.push(`<span class="sp-tag is-warn">🤫 Câm</span>`);
        if (p.alive && canSeeVoteSilence && p.silencedVoteRound === session.round && !isImmuneToSilence(p)) badges.push(`<span class="sp-tag is-warn">🍬 Ngất</span>`);
        if (!p.alive) badges.push(`<span class="sp-tag is-warn">${lupinCanPickDead ? "🌕 Hồi sinh?" : "💀 Ngã"}</span>`);
        if (voteCounts[p.id]) {
          const vc = Number.isInteger(voteCounts[p.id]) ? voteCounts[p.id] : voteCounts[p.id].toFixed(1);
          badges.push(`<span class="sp-tag is-vote">🗳️ ${vc}</span>`);
        }

        const disabled = session.phase === "end" || (!p.alive && !lupinCanPickDead);
        const badgesHtml = badges.length ? `<div class="sp-seat-badges">${badges.join("")}</div>` : "";
        const ariaSeat = `${p.name}${isSelf ? " (Bạn)" : ""}${showRole ? `, ${role.short}` : ", ẩn vai"}${!p.alive ? ", đã ngã" : ""}`;
        return `
          <button type="button" class="${cls}" data-sp-action="select_target" data-target="${esc(p.id)}" data-sp-sid="${sid}" aria-pressed="${isSelected ? "true" : "false"}" aria-label="${esc(ariaSeat)}"${disabled ? " disabled" : ""}>
            <div class="sp-seat-tarot${!p.alive ? " is-dead" : ""}">
              <img src="${seatArt}" alt="${esc(showRole ? role.short : "Ẩn vai")}" loading="lazy" decoding="async" />
              ${!p.alive ? `<span class="sp-seat-dead-mark" aria-hidden="true">💀</span>` : ""}
            </div>
            <div class="sp-seat-info">
              <div class="sp-seat-top">
                <div class="sp-seat-who">
                  <span class="sp-seat-icon" aria-hidden="true">${esc(p.icon)}</span>
                  <span class="sp-seat-name">${esc(p.name)}${isSelf ? " (Bạn)" : ""}</span>
                </div>
              </div>
              ${badgesHtml}
            </div>
          </button>
        `;
      })
      .join("");

    return `<div class="sp-seats-wrap"><div class="${gridCls}">${seatsHtml}</div></div>`;
  }

  function renderBubbleStreamHtml(session, myId, esc) {
    const sid = esc(session.id);
    const all = Array.isArray(session.bubbles) ? session.bubbles : [];
    const limit = session.showAllBubbles ? EXPANDED_VISIBLE_BUBBLES : DEFAULT_VISIBLE_BUBBLES;
    const hiddenCount = Math.max(0, all.length - limit);
    const visible = all.slice(-limit);

    const toggleHtml =
      all.length > DEFAULT_VISIBLE_BUBBLES
        ? `<div class="sp-stream-more"><button type="button" class="sp-more-btn" data-sp-action="toggle_bubbles" data-sp-sid="${sid}">${
            session.showAllBubbles ? "▲ Thu gọn nhật ký" : `▼ Xem thêm (${hiddenCount} tin trước)`
          }</button></div>`
        : "";

    const rowsHtml = visible
      .map((b) => {
        const isSystem = b.kind === "system" || b.kind === "dawn" || b.kind === "vote" || b.kind === "end-hph" || b.kind === "end-4t";
        const isSelf = !isSystem && b.userId === myId;
        const rowCls = ["sp-row", isSystem ? "is-system" : "", isSelf ? "is-self" : "", b.isNew ? "is-new-bubble" : ""]
          .filter(Boolean)
          .join(" ");
        const bubbleCls = [
          "sp-bubble",
          b.kind === "dawn" ? "kind-dawn" : "",
          b.kind === "vote" ? "kind-vote" : "",
          b.kind === "ghost" ? "kind-ghost" : "",
          b.kind === "end-hph" ? "kind-end-hph" : "",
          b.kind === "end-4t" ? "kind-end-4t" : "",
        ]
          .filter(Boolean)
          .join(" ");
        const fxBadge = b.fxLabel
          ? `<span class="sp-fx-pill ${b.fxTone ? "tone-" + esc(b.fxTone) : ""} ${b.isNew ? "is-new-fx" : ""}">${esc(b.fxLabel)}</span>`
          : "";
        const bodyHtml =
          Array.isArray(b.lines) && b.lines.length
            ? `<div class="sp-report-lines">${b.lines.map((ln) => `<div>${esc(ln)}</div>`).join("")}</div>`
            : `<div class="sp-bubble-text">${esc(b.text)}</div>`;
        const avatarHtml = !isSystem && !isSelf ? `<div class="sp-avatar" aria-hidden="true">${esc(b.icon)}</div>` : "";
        return `
          <div class="${rowCls}">
            ${avatarHtml}
            <div class="${bubbleCls}">
              <div class="sp-bubble-head">
                <span class="sp-author">${isSystem ? esc(b.author) : `${esc(b.icon)} ${esc(b.author)}`}</span>
                ${fxBadge}
                <span class="sp-time">${esc(b.time)}</span>
              </div>
              ${bodyHtml}
            </div>
          </div>
        `;
      })
      .join("");

    return `<div class="sp-stream" role="log" aria-live="polite">${toggleHtml}${rowsHtml}</div>`;
  }

  function renderArchivedSummaryHtml(session, my, ctx, esc) {
    const sid = esc(session.id);
    const flags = (session && session.flags) || {};
    const hphWon = session.winnerFaction === "HPH";
    const isNeutralWin = session.winnerFaction === "NEUTRAL";
    const humanWon = Boolean(my && isPlayerWinner(session, my, session.winnerFaction, flags.umbridgeCoWinnerIds));
    const heroKey = isNeutralWin ? "jester" : hphWon ? "harry" : "voldemort";
    const heroArt = esc(resolveArt(heroKey, ctx));
    const tableArt = esc(resolveArt("table", ctx));
    const aliveCount = alivePlayers(session).length;
    const rewardText = formatViewerRewardSummary(session, my);
    const title = hphWon
      ? "🦅 Hội Phượng Hoàng Toàn Thắng!"
      : isNeutralWin
        ? "🃏 Phe Trung Lập Toàn Thắng!"
        : "🐍 Tử Thần Thực Tử Toàn Thắng!";

    return `
      <div class="sp-shell is-end is-archived${session.winnerFaction === "4T" ? " is-end-4t" : ""}${ctx.isEmbed ? " is-embed" : ""}" data-sp-sid="${sid}" style="background-image:url('${tableArt}')">
        <div class="sp-scrim" aria-hidden="true"></div>
        ${cornerSvg("is-tl")}${cornerSvg("is-tr")}${cornerSvg("is-bl")}${cornerSvg("is-br")}
        <div class="sp-archive-body">
          <div class="sp-archive-thumb">
            <img src="${heroArt}" alt="${esc(heroKey)}" loading="lazy" decoding="async" />
          </div>
          <div class="sp-archive-info">
            <div class="sp-archive-title">${title}</div>
            <div class="sp-archive-reason">${esc(session.winReason)}</div>
            <div class="sp-reward-banner ${humanWon ? "" : "is-loss"}">${esc(rewardText)}</div>
            <div class="sp-archive-meta">
              <span class="sp-archive-pill">✈️ Chặng ${Math.min(session.stage, session.totalStages)}/${session.totalStages}</span>
              <span class="sp-archive-pill">👥 ${aliveCount}/${session.playerCount} sống sót</span>
              ${my ? `<span class="sp-archive-pill">🎭 ${esc(ROLES[my.roleId].short)}</span>` : ""}
            </div>
          </div>
          <div class="sp-archive-actions">
            <button type="button" class="sp-pill is-sky" data-sp-action="toggle_chronicle" data-sp-sid="${sid}">📜 ${session.showChronicle ? "Ẩn" : "Biên Niên Sử"}</button>
            <button type="button" class="sp-pill is-emerald" data-sp-action="copy_chronicle" data-sp-sid="${sid}">${flags.chronicleCopied ? "✓ Đã chép!" : "📋 Sao chép"}</button>
            <button type="button" class="sp-pill is-sky" data-sp-action="toggle_review" data-sp-sid="${sid}">👁️ Xem lại ván</button>
            ${my && my.id === session.myId ? `<button type="button" class="sp-pill is-gold" data-sp-action="new_game" data-sp-sid="${sid}">🔄 Chơi Ván Mới</button>` : ""}
          </div>
        </div>
        ${renderChronicleHtml(session, esc)}
      </div>
    `;
  }

  function renderEvilChatDrawerHtml(session, my, esc) {
    if (!session || !session.showEvilChat || !canUseEvilChat(my)) return "";
    const sid = esc(session.id);
    const allies = session.players.filter((p) => p.faction === "4T");
    const rosterHtml = allies
      .map((p) => {
        const r = ROLES[p.roleId] || ROLES.decoy;
        const marks = `${p.bittenByFenrir ? " 🐺" : ""}${p.alive ? "" : " 💀"}`;
        return `<span class="sp-evil-member${p.alive ? "" : " is-dead"}">${esc(p.icon)} ${esc(p.name)} · ${esc(r.short)}${marks}</span>`;
      })
      .join("");

    const sharedIntel =
      session.flags && session.flags.evilIntel && Array.isArray(session.flags.evilIntel.sharedLogs)
        ? session.flags.evilIntel.sharedLogs.slice(-4)
        : [];
    const intelHtml = sharedIntel.length
      ? `<div class="sp-evil-intel"><div class="sp-evil-intel-title">📜 Tình báo 4T</div>${sharedIntel
          .map((ln) => `<div class="sp-evil-intel-item">${esc(ln)}</div>`)
          .join("")}</div>`
      : "";

    const msgs = Array.isArray(session.evilChat) ? session.evilChat : [];
    const logHtml = msgs.length
      ? msgs
          .map((m) => {
            const isSelf = m.userId === my.id;
            const cls = `sp-evil-msg${isSelf ? " is-self" : ""}${!m.alive ? " is-ghost" : ""}`;
            const phaseTag = m.phase === "day" ? `☀️ N${m.round}` : `🌙 Đ${m.round}`;
            const ghostTag = !m.alive ? ` <span class="sp-evil-ghost-tag">👻 Bóng ma</span>` : "";
            return `
              <div class="${cls}">
                <div class="sp-evil-msg-meta">
                  <span class="sp-evil-msg-author">${esc(m.icon)} ${esc(m.author)} · ${esc(m.roleShort)}${ghostTag}</span>
                  <span class="sp-evil-msg-time">${phaseTag} · ${esc(m.time)}</span>
                </div>
                <div class="sp-evil-msg-text">${esc(m.text)}</div>
              </div>
            `;
          })
          .join("")
      : `<div class="sp-evil-empty">Bàn chiến thuật kín với đồng đội 4T cả Đêm lẫn Ngày (Bóng Ma 4T đã loại vẫn đọc & nhắn được). Phe HPH hoàn toàn không thấy kênh này.</div>`;

    const canSend = session.phase === "night" || session.phase === "day";
    const placeholder = my.alive
      ? "Nhắn mật cho phe 4T (Đêm & Ngày)..."
      : "👻 Nhắn mật từ Bóng Ma 4T (Đêm & Ngày)...";
    const formHtml = canSend
      ? `
        <div class="sp-evil-form">
          <input type="text" class="sp-evil-input" data-sp-evil-input="${sid}" maxlength="${EVIL_CHAT_MAX_CHARS}" autocomplete="off" value="${esc(session.evilChatDraft || "")}" placeholder="${esc(placeholder)}" aria-label="Tin nhắn mật phe Tử Thần Thực Tử" />
          <button type="button" class="sp-pill is-emerald sp-evil-send" data-sp-action="send_evil_chat" data-sp-sid="${sid}">🐍 Gửi</button>
        </div>
      `
      : `<div class="sp-evil-locked">📜 Kênh Mật 4T đã khóa (ván đã kết thúc).</div>`;

    return `
      <div class="sp-evil-chat" data-sp-evil-sid="${sid}" aria-label="Kênh Mật Tử Thần Thực Tử">
        <div class="sp-evil-head">
          <div class="sp-evil-title-wrap">
            <span class="sp-evil-title">🐍 Kênh Mật 4T · Đêm & Ngày</span>
            <span class="sp-evil-lock">🔒 Chỉ phe 4T thấy</span>
          </div>
          <button type="button" class="sp-mini-btn sp-icon-btn sp-evil-close" data-sp-action="toggle_evil_chat" data-sp-sid="${sid}" aria-label="Đóng Kênh Mật 4T" title="Đóng">✕</button>
        </div>
        <div class="sp-evil-roster">${rosterHtml}</div>
        ${intelHtml}
        <div class="sp-evil-log" role="log" aria-live="polite">${logHtml}</div>
        ${formHtml}
      </div>
    `;
  }

  function renderHtml(session, ctx) {
    if (!session || !Array.isArray(session.players)) return "";
    const safeCtx = ctx || {};
    const esc = typeof safeCtx.escapeHtml === "function" ? safeCtx.escapeHtml : defaultEscapeHtml;
    const my = getViewerPlayer(session, safeCtx);

    if (session.phase === "end" && !session.reviewBoard) {
      return renderArchivedSummaryHtml(session, my, safeCtx, esc);
    }

    const flags = (session && session.flags) || {};
    const hasFx = Boolean(session.fx);
    const isShake = Boolean(session.fx && (session.fx.tone === "kill" || session.fx.tone === "loss"));
    const isWon = Boolean(
      session.phase === "end" && my && isPlayerWinner(session, my, session.winnerFaction, flags.umbridgeCoWinnerIds)
    );
    const tableArt = esc(resolveArt("table", safeCtx));

    const shellCls = [
      "sp-shell",
      safeCtx.isEmbed ? "is-embed" : "",
      session.expanded ? "is-expanded" : "",
      session.phase === "night" ? "is-night" : "",
      session.phase === "day" ? "is-day" : "",
      session.phase === "end" ? "is-end" : "",
      session.phase === "end" && session.winnerFaction === "4T" ? "is-end-4t" : "",
      hasFx ? "has-fx" : "",
      isShake ? "has-fx-shake" : "",
      isWon ? "is-just-won" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const flashTone = session.fx && session.fx.tone ? "tone-" + esc(session.fx.tone) : "";

    /* COMPOSER MOVED TO THE TOP — right under HUD & above RoleCard/Seats! */
    return `
      <div class="${shellCls}" data-sp-sid="${esc(session.id)}" data-fx-seq="${Number(session.fxSeq || 0)}" style="background-image:url('${tableArt}')">
        <div class="sp-scrim" aria-hidden="true"></div>
        ${cornerSvg("is-tl")}${cornerSvg("is-tr")}${cornerSvg("is-bl")}${cornerSvg("is-br")}
        ${isWon ? `<div class="sp-sparkles" aria-hidden="true"></div>` : ""}
        ${hasFx ? `<div class="sp-fx-flash ${flashTone}" aria-hidden="true"></div>` : ""}
        <div class="sp-content-layer">
          ${renderHudHtml(session, my, esc)}
          ${renderComposerHtml(session, my, safeCtx, esc)}
          ${renderEvilChatDrawerHtml(session, my, esc)}
          ${renderRoleCardHtml(session, my, safeCtx, esc)}
          ${my && my.id === session.myId ? renderSetupDrawerHtml(session, safeCtx, esc) : ""}
          ${renderWeasleyHtml(session, my, esc)}
          ${renderRulesHtml(session, safeCtx, esc)}
          ${renderChronicleHtml(session, esc)}
          ${renderSeatsHtml(session, my, safeCtx, esc)}
          ${renderBubbleStreamHtml(session, my ? my.id : "", esc)}
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     PUBLIC API & ACTION DISPATCHER
     ========================================================================== */
  function createSession(ctx) {
    return initSessionFields({}, ctx || {});
  }

  function createGameMessage(ctx) {
    const safeCtx = ctx || {};
    const users = Array.isArray(safeCtx.users) && safeCtx.users.length ? safeCtx.users : FALLBACK_USERS;
    const activeUser = safeCtx.activeUser || users[0] || FALLBACK_USERS[0];
    const nowTimeFn = typeof safeCtx.nowTime === "function" ? safeCtx.nowTime : defaultNowTime;
    const session = createSession(safeCtx);
    return {
      id: session.id,
      kind: "seven_potters",
      userId: activeUser.id,
      author: activeUser.name,
      icon: "⚡",
      time: nowTimeFn(),
      session,
      reactions: {},
    };
  }

  function copyTextSafe(text) {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).catch(() => {});
        return true;
      }
    } catch (_) {}
    try {
      if (typeof document !== "undefined") {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        return true;
      }
    } catch (_) {}
    return false;
  }

  function handleAction(session, btnEl, ctx) {
    if (!session || !Array.isArray(session.players) || !btnEl) return false;
    const safeCtx = ctx || {};
    const getAttr = (k) => (typeof btnEl.getAttribute === "function" ? btnEl.getAttribute(k) || "" : (btnEl.dataset && btnEl.dataset[k]) || "");
    const action = getAttr("data-sp-action");
    if (!action) return false;

    const targetAttr = getAttr("data-target");
    const target2Attr = getAttr("data-target2");
    const itemAttr = getAttr("data-item");
    const roleAttr = getAttr("data-role");
    const countAttr = getAttr("data-count");
    const evilAttr = getAttr("data-evil");
    const modeAttr = getAttr("data-mode");
    const actAttr = getAttr("data-act");

    const viewer = getViewerPlayer(session, safeCtx);
    const isHostViewer = Boolean(viewer && viewer.id === session.myId);

    // Pure UI toggles
    if (action === "toggle_rules") { clearTransientFlags(session); session.showRules = !session.showRules; playSfx(session, "click"); return true; }
    if (action === "toggle_role") { clearTransientFlags(session); session.showRoleCard = !session.showRoleCard; playSfx(session, "click"); return true; }
    if (action === "toggle_weasley") { clearTransientFlags(session); session.showWeasley = !session.showWeasley; playSfx(session, "click"); return true; }
    if (action === "toggle_setup") {
      if (!isHostViewer) return false;
      clearTransientFlags(session);
      session.showSetup = !session.showSetup;
      playSfx(session, "click");
      return true;
    }
    if (action === "toggle_evil_chat") {
      if (!canUseEvilChat(viewer)) return false;
      clearTransientFlags(session);
      markEvilChatSeen(session, viewer);
      session.showEvilChat = !session.showEvilChat;
      playSfx(session, "click");
      return true;
    }
    if (action === "send_evil_chat") {
      if (!canUseEvilChat(viewer)) return false;
      let rawText = typeof safeCtx.evilChatText === "string" ? safeCtx.evilChatText : "";
      if (!rawText && typeof btnEl.closest === "function") {
        const box = btnEl.closest(".sp-evil-chat");
        const inp = box && typeof box.querySelector === "function" ? box.querySelector("[data-sp-evil-input]") : null;
        if (inp && typeof inp.value === "string") rawText = inp.value;
      }
      if (!rawText && typeof session.evilChatDraft === "string") rawText = session.evilChatDraft;
      const sent = pushEvilChatMessage(session, viewer, rawText, safeCtx);
      return Boolean(sent);
    }
    if (action === "toggle_chronicle") {
      if (session.phase !== "end") return false;
      clearTransientFlags(session);
      session.showChronicle = !session.showChronicle;
      playSfx(session, "click");
      return true;
    }
    if (action === "copy_chronicle") {
      if (session.phase !== "end") return false;
      clearTransientFlags(session);
      const lines =
        Array.isArray(session.chronicleLines) && session.chronicleLines.length
          ? session.chronicleLines
          : generateChronicle(session);
      copyTextSafe(lines.join("\n"));
      if (session.flags) session.flags.chronicleCopied = true;
      playSfx(session, "weasley");
      return true;
    }
    if (action === "toggle_chaos") {
      if (!isHostViewer) return false;
      clearTransientFlags(session);
      session.chaosEventsEnabled = !session.chaosEventsEnabled;
      playSfx(session, "click");
      return true;
    }
    if (action === "toggle_ghost_vote") {
      if (!isHostViewer) return false;
      clearTransientFlags(session);
      session.ghostVoteEnabled = !session.ghostVoteEnabled;
      playSfx(session, "click");
      return true;
    }
    if (action === "toggle_custom_role") {
      if (!isHostViewer) return false;
      clearTransientFlags(session);
      if (!roleAttr || !ROLES[roleAttr] || roleAttr === "harry" || roleAttr === "voldemort") return false;
      const cur = Array.isArray(session.customRoleIds) ? session.customRoleIds.slice() : DEFAULT_CUSTOM_DECK.slice();
      const idx = cur.indexOf(roleAttr);
      if (idx >= 0 && roleAttr !== "decoy") {
        cur.splice(idx, 1);
      } else if (idx >= 0 && cur.filter((x) => x === "decoy").length > 0 && cur.length > 4) {
        cur.splice(idx, 1);
      } else if (cur.length < 15) {
        cur.push(roleAttr);
      }
      session.customRoleIds = sanitizeCustomDeck(cur, null);
      playSfx(session, "click");
      return true;
    }
    if (action === "toggle_bubbles") { clearTransientFlags(session); session.showAllBubbles = !session.showAllBubbles; playSfx(session, "click"); return true; }
    if (action === "toggle_sfx") { clearTransientFlags(session); session.sfxEnabled = session.sfxEnabled === false; if (session.sfxEnabled) playSfx(session, "weasley"); return true; }
    if (action === "toggle_expand") { clearTransientFlags(session); session.expanded = !session.expanded; playSfx(session, "click"); return true; }
    if (action === "toggle_review") { clearTransientFlags(session); session.reviewBoard = !session.reviewBoard; playSfx(session, "click"); return true; }
    if (action === "flip_role_card") { clearTransientFlags(session); session.roleCardFlipped = !session.roleCardFlipped; playSfx(session, "click"); return true; }

    if (action === "select_target") {
      if (!isHostViewer) return false;
      clearTransientFlags(session);
      const tp = getPlayer(session, targetAttr);
      const my = viewer;
      const lupinDeadOk = Boolean(my && my.alive && my.roleId === "lupin" && !my.lupinPotionUsed && session.phase === "night");
      if (!tp || session.phase === "end" || (!tp.alive && !lupinDeadOk)) return false;
      const prev1 = session.selectedTargetId;
      session.selectedTargetId = tp.id;
      if (isHumanDoubleKillNight(session, my) && session.selectedSecondTargetId === tp.id) {
        const prevP = getPlayer(session, prev1);
        if (prevP && prevP.alive && prevP.faction !== "4T" && prevP.id !== tp.id) {
          session.selectedSecondTargetId = prevP.id;
        } else {
          const alt = alivePlayers(session).find((p) => p.faction !== "4T" && p.id !== tp.id);
          session.selectedSecondTargetId = alt ? alt.id : null;
        }
      }
      playSfx(session, "click");
      return true;
    }

    if (action === "select_second_target") {
      if (!isHostViewer) return false;
      clearTransientFlags(session);
      const my = viewer;
      if (!isHumanDoubleKillNight(session, my)) return false;
      const tp = getPlayer(session, targetAttr);
      if (!tp || !tp.alive || tp.faction === "4T" || tp.id === session.selectedTargetId) return false;
      session.selectedSecondTargetId = tp.id;
      playSfx(session, "click");
      return true;
    }

    const bumpFx = () => {
      clearTransientFlags(session);
      session.fxSeq = Number(session.fxSeq || 0) + 1;
    };

    const finish = (changed, fallbackSfx) => {
      if (!changed) return false;
      playSfx(session, session.pendingSfx || fallbackSfx || "click");
      return true;
    };

    if (action === "resolve_interrupt") {
      if (!viewer || !session.pendingInterrupt || viewer.id !== session.pendingInterrupt.playerId) return false;
      bumpFx();
      return finish(resolveInterrupt(session, targetAttr, safeCtx), "spell");
    }

    if (
      action === "new_game" ||
      action === "set_role" ||
      action === "set_count" ||
      action === "set_evil_count" ||
      action === "set_mode" ||
      action === "apply_custom_deck"
    ) {
      if (!isHostViewer) return false;
      bumpFx();
      const keepSfx = session.sfxEnabled !== false;
      const keepSetup =
        session.showSetup &&
        (action === "set_mode" || action === "set_count" || action === "set_evil_count" || action === "apply_custom_deck");
      const nextCtx = Object.assign({}, safeCtx);
      if (action === "set_role" || roleAttr) {
        nextCtx.preferredRole = roleAttr === "random" ? "" : roleAttr;
      }
      if (action === "set_mode" && modeAttr) {
        nextCtx.gameMode = modeAttr;
      }
      if (action === "set_evil_count") {
        nextCtx.customEvilCount = evilAttr === "auto" || !evilAttr ? null : Number(evilAttr);
      }
      if (action === "apply_custom_deck") {
        nextCtx.gameMode = "CUSTOM";
        nextCtx.customRoleIds = session.customRoleIds;
        nextCtx.playerCount = clampInt(session.customRoleIds.length, 4, 15, 6);
      } else if (countAttr) {
        nextCtx.playerCount = Number(countAttr);
      }
      initSessionFields(session, nextCtx, session.id, keepSfx);
      session.showSetup = keepSetup;
      session.fxSeq = 1;
      playSfx(session, "spell");
      return true;
    }

    if (action === "use_item") {
      if (!viewer) return false;
      bumpFx();
      return finish(useWeasleyItem(session, viewer.id, itemAttr, targetAttr || session.selectedTargetId, safeCtx), "weasley");
    }

    if (action === "night_action") {
      if (!isHostViewer || session.phase !== "night" || session.pendingInterrupt) return false;
      bumpFx();
      const my = viewer;
      const actType = actAttr || "pass";
      const tId = targetAttr || session.selectedTargetId || null;
      const noTargetTypes = ["pass", "abstain_kill", "kingsley_rescue", "george_powder", "draco_pledge_hph", "draco_pledge_4t"];
      const act = {
        type: actType,
        targetId: noTargetTypes.includes(actType) ? null : tId,
      };
      if (actType === "kill" && isHumanDoubleKillNight(session, my)) {
        const non4tAlive = alivePlayers(session).filter((p) => p.faction !== "4T");
        if (non4tAlive.length >= 2) {
          if (target2Attr) {
            const secP = getPlayer(session, target2Attr);
            if (!secP || !secP.alive || secP.faction === "4T" || secP.id === act.targetId) return false;
            act.secondTargetId = secP.id;
          } else {
            const secP =
              [session.selectedSecondTargetId, session.selectedTargetId]
                .map((id) => getPlayer(session, id))
                .find((p) => p && p.alive && p.faction !== "4T" && p.id !== act.targetId) ||
              non4tAlive.find((p) => p.id !== act.targetId);
            if (!secP) return false;
            act.secondTargetId = secP.id;
          }
        }
      }
      if (my && my.alive) {
        const check = validateNightAction(session, my, act);
        if (!check.ok) return false;
      } else if (actType !== "pass") {
        return false;
      }
      return finish(resolveNight(session, act, safeCtx), "spell");
    }

    if (action === "moody_shoot") {
      if (!isHostViewer || session.phase !== "day" || session.pendingInterrupt) return false;
      bumpFx();
      return finish(executeMoodyShot(session, viewer.id, targetAttr || session.selectedTargetId, safeCtx), "kill");
    }

    if (action === "vote") {
      if (!isHostViewer || session.phase !== "day" || session.pendingInterrupt) return false;
      const my = viewer;
      const isGhostAllowed = Boolean(my && !my.alive && session.ghostVoteEnabled);
      if (!my || (!my.alive && !isGhostAllowed)) return false;
      if (my.alive && my.silencedVoteRound === session.round && !isImmuneToSilence(my)) return false;
      const choice = targetAttr === "ABSTAIN" ? "ABSTAIN" : targetAttr || session.selectedTargetId || "ABSTAIN";
      bumpFx();
      return finish(resolveDayVotes(session, choice, safeCtx), "vote");
    }

    if (action === "resolve_day_votes") {
      if (!isHostViewer || session.phase !== "day" || session.pendingInterrupt) return false;
      bumpFx();
      return finish(resolveDayVotes(session, "ABSTAIN", safeCtx), "vote");
    }

    if (action === "fast_finish") {
      if (!isHostViewer) return false;
      bumpFx();
      let guard = 0;
      let changed = false;
      while (guard++ < 28 && session.phase !== "end") {
        if (session.pendingInterrupt) {
          resolveInterrupt(session, session.pendingInterrupt.candidates[0], safeCtx);
          changed = true;
          continue;
        }
        if (session.phase === "night") {
          if (!resolveNight(session, { type: "pass", targetId: null }, safeCtx)) break;
          changed = true;
        } else if (session.phase === "day") {
          if (!resolveDayVotes(session, "ABSTAIN", safeCtx)) break;
          changed = true;
        } else {
          break;
        }
      }
      return finish(changed, "win");
    }

    return false;
  }

  const FlooSevenPotters = {
    WIN_WALLET_REWARD,
    LOSE_CURSE_MINUTES,
    ROLES,
    ROLE_IDS,
    FLIGHT_STAGES,
    OPTIMAL_BALANCE_SPEC,
    WEASLEY_ITEMS,
    DEFAULT_ART,
    setAssets,
    createSession,
    createGameMessage,
    renderHtml,
    handleAction,
    _engine: {
      OPTIMAL_BALANCE_SPEC,
      EVIL_CHAT_MAX_MESSAGES,
      EVIL_CHAT_MAX_CHARS,
      canUseEvilChat,
      pushEvilChatMessage,
      isPlayerWinner,
      formatViewerRewardSummary,
      defaultEscapeHtml,
      getMaxEvilCount,
      pickRolesForTable,
      validateNightAction,
      resolveNight,
      resolveDayVotes,
      resolveInterrupt,
      executeMoodyShot,
      useWeasleyItem,
      evaluateWinCondition,
      generateChronicle,
    },
  };

  if (typeof window !== "undefined") {
    window.FlooSevenPotters = FlooSevenPotters;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = FlooSevenPotters;
  }
})();
