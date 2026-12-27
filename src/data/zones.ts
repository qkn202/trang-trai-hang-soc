import { PathType, TerrainType, ZoneDef, ZoneId } from '../types/game';

export const GRID_SIZE = 88;

export function isWaterLikeTerrain(terrain: TerrainType | undefined | null): boolean {
  return terrain === 'water' || terrain === 'sea';
}

export const ZONES: ZoneDef[] = [
  {
    id: 'ga_hogsmeade',
    name: 'Sân Nhà Hang Sóc (The Burrow)',
    subtitle: 'Trảng cỏ nắng ấm rộng mở bên suối lau sậy — nơi khởi dựng Nhà 6 Tầng, Lò Bánh Bà Molly & Kho Ford Anglia',
    x1: 0,
    y1: 12,
    x2: 17,
    y2: 41,
    defaultTerrain: 'grass',
    unlockLevel: 1,
    unlockCost: 0,
    guardianName: 'Bà Molly Weasley',
    guardianQuote: 'Đất đồi Hang Sóc rộng rãi ngập nắng đã sẵn sàng! Con hãy gặt lúa, giao đơn cú lấy 🌟 Sao để tự tay dựng từng ngôi nhà nhé!',
    accentColor: '#d97706',
  },
  {
    id: 'bia_rung_cam',
    name: 'Ao Ếch Xanh & Đầm Lau Sậy',
    subtitle: 'Đầm nước lau sậy rì rào phía Nam thung lũng, ếch xanh nhảy lá súng, cầu ván gỗ mộc & guồng nước quay',
    x1: 0,
    y1: 42,
    x2: 25,
    y2: 56,
    defaultTerrain: 'grass',
    unlockLevel: 4,
    unlockCost: 0,
    guardianName: 'Ông Arthur Weasley',
    guardianQuote: 'Ta vừa lắp thêm bánh răng gỗ cho guồng nước ngoài đầm sậy — xay lúa mì mịn cực kỳ nhé!',
    accentColor: '#10b981',
  },
  {
    id: 'hem_xeo',
    name: 'Đồi Cỏ Nắng Sớm Hang Sóc',
    subtitle: 'Thảo nguyên trung tâm rộng thênh thang để ghép ruộng canh tác, vườn bí ngô, sân đàn gà & dựng xưởng thủ công',
    x1: 18,
    y1: 12,
    x2: 35,
    y2: 41,
    defaultTerrain: 'grass',
    unlockLevel: 1,
    unlockCost: 0,
    guardianName: 'Ginny Weasley',
    guardianQuote: 'Bãi cỏ trung tâm rộng thênh thang này tha hồ cho mình quy hoạch lối đá, vườn táo và lò bánh nè!',
    accentColor: '#eab308',
  },
  {
    id: 'ho_den',
    name: 'Đồng Cỏ Gà Nâu, Quái Lùng Nhùng & Niffler',
    subtitle: 'Rào gỗ chăn đàn gà mái nâu béo, Quái Lùng Nhùng bông xù và Niffler ôm đồng xu vàng',
    x1: 26,
    y1: 42,
    x2: 51,
    y2: 56,
    defaultTerrain: 'grass',
    unlockLevel: 8,
    unlockCost: 0,
    guardianName: 'Ron Weasley',
    guardianQuote: 'Nắng chiều rọi xuống bờ sậy xanh mướt, bầy ếch bên guồng nước ông Arthur kêu râm ran vui tai lắm đấy!',
    accentColor: '#06b6d4',
  },
  {
    id: 'lang_tuyet',
    name: 'Rạp Lều Lụa Trắng Hội Mùa Gặt',
    subtitle: 'Lều chóp lụa trắng-vàng chăng đèn lồng ấm áp trên đồi táo phục vụ đại tiệc gia đình',
    x1: 0,
    y1: 0,
    x2: 25,
    y2: 11,
    defaultTerrain: 'grass',
    unlockLevel: 14,
    unlockCost: 0,
    guardianName: 'Bill & Fleur Weasley',
    guardianQuote: 'Rạp lụa trắng trên đồi vườn táo đã sẵn sàng cho những bàn đại tiệc mùa gặt rực rỡ nhất!',
    accentColor: '#f59e0b',
  },
  {
    id: 'vuon_thao_duoc',
    name: 'Cầu Đá Rêu & Ngõ Đá Cuội Hogsmeade',
    subtitle: 'Qua cầu vòm đá cổ sang Tiệm Kẹo Honeydukes mái bạc hà & Quán Ủ Bia Bơ Ba Cây Chổi',
    x1: 26,
    y1: 0,
    x2: 51,
    y2: 11,
    defaultTerrain: 'grass',
    unlockLevel: 21,
    unlockCost: 0,
    guardianName: 'Bà Rosmerta',
    guardianQuote: 'Mẻ táo và mật ong từ Hang Sóc gửi sang giúp quán Ba Cây Chổi ủ Bia Bơ thơm nức cả ngõ!',
    accentColor: '#38bdf8',
  },
  {
    id: 'ham_gringotts',
    name: 'Khu Nhà Kính Thảo Dược Bà Sprout',
    subtitle: 'Nhà kính vòm sắt-thuỷ tinh xanh ngọc kiểu Victoria lấp lánh chậu Mandrake & thảo dược quý',
    x1: 36,
    y1: 12,
    x2: 51,
    y2: 41,
    defaultTerrain: 'grass',
    unlockLevel: 30,
    unlockCost: 0,
    guardianName: 'Giáo sư Pomona Sprout',
    guardianQuote: 'Nhớ đeo bịt tai bông hồng trên cọc gỗ trước khi nhổ chậu Mandrake non nhé các con!',
    accentColor: '#22c55e',
  },
  {
    id: 'san_quidditch',
    name: 'Đồi Cối Xay Gió & Cánh Đồng Lúa Mạch',
    subtitle: 'Cối xay gió cánh buồm gỗ quay đều trên sườn đồi Devon xanh mướt nắng vàng',
    x1: 0,
    y1: 57,
    x2: 51,
    y2: 71,
    defaultTerrain: 'grass',
    unlockLevel: 42,
    unlockCost: 0,
    guardianName: 'Amos & Cedric Diggory',
    guardianQuote: 'Gió đồi Ottery St Catchpole thổi căng cánh buồm cối xay suốt bốn mùa bội thu!',
    accentColor: '#ef4444',
  },
  {
    id: 'thung_lung_rong',
    name: 'Bìa Rừng Bác Hagrid & Suối Bằng Mã',
    subtitle: 'Chòi đá tròn của bác Hagrid, luống bí ngô khổng lồ, hồ nước trong & sân chăn Bằng Mã, Kỳ Lân',
    x1: 52,
    y1: 36,
    x2: 71,
    y2: 71,
    defaultTerrain: 'grass',
    unlockLevel: 58,
    unlockCost: 0,
    guardianName: 'Rubeus Hagrid',
    guardianQuote: 'Nhìn mấy quả bí ngô to bằng cái xe ngựa trước chòi đá của bác này! Buckbeak thích mê luôn!',
    accentColor: '#a855f7',
  },
  {
    id: 'lau_dai_hogwarts',
    name: 'Quảng Trường Lễ Hội Mùa Màng Hogsmeade',
    subtitle: 'Hội chợ nông sản phù thủy lớn nhất vùng với đài phun nước cổ, nến bay & pháo hoa Weasley',
    x1: 52,
    y1: 0,
    x2: 71,
    y2: 35,
    defaultTerrain: 'stone',
    unlockLevel: 76,
    unlockCost: 0,
    guardianName: 'Cụ Albus Dumbledore',
    guardianQuote: 'Không phép thuật nào ấm áp hơn một mùa màng trù phú được sẻ chia bên gia đình và bè bạn.',
    accentColor: '#fbbf24',
  },
  {
    id: 'ho_sen_ngoc',
    name: 'Hồ Sen Ngọc & Đầm Cá Koi Hogsmeade',
    subtitle: 'Đầm hồ trong vắt phía Đông nở rộ sen hồng, đảo gỗ nối đôi cầu ván, Thủy Tạ ngắm cá Koi & dòng suối đổ thẳng ra biển',
    x1: 72,
    y1: 0,
    x2: 87,
    y2: 71,
    defaultTerrain: 'grass',
    unlockLevel: 12,
    unlockCost: 0,
    guardianName: 'Luna Lovegood & Neville Longbottom',
    guardianQuote: 'Hoa sen ngọc nở rộ trên mặt hồ tĩnh lặng — nghe nói thả lễ vật xuống Đảo Sen sẽ đánh thức lời chúc cổ xưa đấy!',
    accentColor: '#14b8a6',
  },
  {
    id: 'vinh_bien_cornish',
    name: 'Vịnh Biển San Hô & Hải Đăng Cornish',
    subtitle: 'Bãi cát vàng nắng ấm ngập vỏ sò, cầu cảng gỗ vươn ra đại dương xanh thẳm, ngọn hải đăng xoay đèn & lồng bắt tôm hùm',
    x1: 0,
    y1: 72,
    x2: 87,
    y2: 87,
    defaultTerrain: 'sand',
    unlockLevel: 25,
    unlockCost: 0,
    guardianName: 'Bill & Fleur Weasley (Lều Vỏ Sò)',
    guardianQuote: 'Gió biển Cornish mặn mà mang theo vỏ sò ngọc và tôm hùm xanh — ra cầu cảng quăng cần câu đại dương ngay nào!',
    accentColor: '#0284c7',
  },
];

/** Sinusoidal organic coastal shoreline dividing sandy beach (<= shoreY) from deep Cornish sea (> shoreY). */
export function getCornishCoastShoreY(gx: number): number {
  return 75 + Math.round(Math.sin(gx * 0.16) * 1.0);
}

/**
 * Procedural 0-byte default terrain layout for expanded lakeside & coastal zones (`ho_sen_ngoc`, `vinh_bien_cornish`).
 * Keeps all legacy `[0..71, 0..71]` tiles 100% untouched while preventing 2,560+ entries from bloating Firestore save JSON.
 */
export function getDefaultTerrainAt(gx: number, gy: number, zone?: ZoneDef): TerrainType {
  const z = zone ?? getZoneAt(gx, gy);

  // Vùng #11: Hồ Sen Ngọc & Đầm Cá Koi (x: 72..87, y: 0..71)
  if (z.id === 'ho_sen_ngoc') {
    // Đảo Sen Giữa Hồ xây được công trình Thủy Tạ (x: 78..82, y: 28..35)
    if (gx >= 78 && gx <= 82 && gy >= 28 && gy <= 35) {
      return 'grass';
    }
    // Lạch suối chảy xuôi từ Hồ Sen xuống hòa vào Vịnh Biển Cornish (x: 78..81, y: 58..71)
    if (gy >= 58 && gy <= 71 && gx >= 78 && gx <= 81) {
      return 'water';
    }
    // Mặt Hồ Sen uốn lượn (x: 75..85, y: 12..57) với đường cong mềm ở góc
    if (gx >= 75 && gx <= 85 && gy >= 12 && gy <= 57) {
      const dx = (gx - 80) / 5.4;
      const dy = (gy - 34.5) / 23.2;
      const organicRim = Math.sin(gy * 0.24) * 0.14;
      if (dx * dx + dy * dy <= 1.08 + organicRim) {
        return 'water';
      }
    }
    return 'grass';
  }

  // Vùng #12: Vịnh Biển San Hô & Hải Đăng Cornish (x: 0..87, y: 72..87)
  if (z.id === 'vinh_bien_cornish') {
    // Mũi Đá Hải Đăng nhô ra biển ở phía Đông Nam (x: 64..73, y: 72..78)
    if (gx >= 64 && gx <= 73 && gy >= 72 && gy <= 78) {
      const dx = (gx - 68.5) / 4.8;
      const dy = (gy - 72.0) / 6.2;
      if (dx * dx + dy * dy <= 1.05) {
        return gx >= 66 && gx <= 71 && gy >= 73 && gy <= 76 ? 'stone' : 'sand';
      }
    }
    // Cửa sông từ Hồ Sen Ngọc đổ thẳng ra đại dương (x: 78..81, y: 72..75)
    if (gx >= 78 && gx <= 81 && gy >= 72 && gy <= 75) {
      return 'water';
    }
    const shoreY = getCornishCoastShoreY(gx);
    return gy <= shoreY ? 'sand' : 'sea';
  }

  return z.defaultTerrain;
}

/** Procedural 0-byte default wooden bridges & harbor piers for the expanded lake and sea zones. */
export function getDefaultPathAt(gx: number, gy: number, zone?: ZoneDef): PathType {
  const z = zone ?? getZoneAt(gx, gy);
  if (z.id === 'ho_sen_ngoc') {
    // Đôi cầu gỗ mộc bắc sang Đảo Sen Giữa Hồ
    if ((gy === 31 || gy === 32) && ((gx >= 74 && gx <= 77) || (gx >= 83 && gx <= 85))) {
      return 'wood_pier';
    }
    // Cầu gỗ qua lạch nước nối sang bãi cát phía Đông
    if ((gy === 65 || gy === 66) && gx >= 77 && gx <= 82) {
      return 'wood_pier';
    }
  }
  if (z.id === 'vinh_bien_cornish') {
    // Cầu Cảng Gỗ Vịnh Cornish vươn thẳng ra sóng biển (x: 34..37, y: 74..81)
    if (gx >= 34 && gx <= 37 && gy >= 74 && gy <= 81) {
      return 'wood_pier';
    }
    // Cầu gỗ ven bờ bắc qua cửa sông Hồ Sen đổ ra biển
    if ((gy === 73 || gy === 74) && gx >= 77 && gx <= 82) {
      return 'wood_pier';
    }
  }
  return 'none';
}

export function getZoneAt(gx: number, gy: number): ZoneDef {
  for (const z of ZONES) {
    if (gx >= z.x1 && gx <= z.x2 && gy >= z.y1 && gy <= z.y2) {
      return z;
    }
  }
  return ZONES[0];
}

export function getZoneById(id: ZoneId): ZoneDef {
  return ZONES.find((z) => z.id === id) || ZONES[0];
}
