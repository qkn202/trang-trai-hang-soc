import { gameNow } from './gameClock';
import { getCatalogItem, getCropFamily } from '../data/catalog';
import { getZoneAt } from '../data/zones';
import type { CropFamily, GameState, PlacedBuilding, ZoneId } from '../types/game';

export interface ZoneBiomeBonusDef {
  zoneId: ZoneId;
  titleVi: string;
  perkSummaryVi: string;
  badgeEmoji: string;
  /** Giảm thời gian chín cây trồng (vd 0.85 = -15%) — áp dụng cho targetCropFamilies hoặc mọi cây nếu undefined */
  cropTimeMult?: number;
  targetCropFamilies?: readonly CropFamily[];
  /** Tăng sản lượng (+0.25 = +25% cơ hội ra thêm +1 món) */
  cropYieldBonusChance?: number;
  /** Giảm thời gian chế biến xưởng (vd 0.85 = -15%) */
  workshopTimeMult?: number;
  /** Giảm thời gian đồng cỏ thú */
  pastureTimeMult?: number;
  /** Tăng tỉ lệ đột biến Grow a Garden */
  mutationBonusAdd?: number;
  /** Tăng cân nặng Quả Khổng Lồ */
  trophyWeightBonus?: number;
  /** Tăng thưởng Mỹ Quan khu vực */
  beautyMult?: number;
}

export const ZONE_BIOME_BONUSES: Record<ZoneId, ZoneBiomeBonusDef> = {
  ga_hogsmeade: {
    zoneId: 'ga_hogsmeade',
    titleVi: 'Đất Ấm Sân Hang Sóc',
    perkSummaryVi: 'Xưởng chế biến gần sân nhà nhanh hơn −8% & +8% điểm Mỹ Quan ấm cúng',
    badgeEmoji: '🏡',
    workshopTimeMult: 0.92,
    beautyMult: 1.08,
  },
  hem_xeo: {
    zoneId: 'hem_xeo',
    titleVi: 'Đồi Nắng Sớm Trù Phú',
    perkSummaryVi: 'Mọi luống rau củ & hoa trên đồi nắng lớn nhanh −10%',
    badgeEmoji: '☀️',
    cropTimeMult: 0.90,
    targetCropFamilies: ['produce', 'flower'],
  },
  bia_rung_cam: {
    zoneId: 'bia_rung_cam',
    titleVi: 'Đầm Sậy Ẩm Mượt',
    perkSummaryVi: '+12% tỉ lệ Đột Biến Đẫm Mưa & −10% giờ xay bột/xưởng gần đầm',
    badgeEmoji: '🌿',
    mutationBonusAdd: 0.12,
    workshopTimeMult: 0.90,
  },
  ho_den: {
    zoneId: 'ho_den',
    titleVi: 'Đồng Cỏ Sinh Vật Phép',
    perkSummaryVi: 'Đồng Cỏ Thú đặt tại đây thu hoạch nhanh hơn −15%',
    badgeEmoji: '🐾',
    pastureTimeMult: 0.85,
  },
  lang_tuyet: {
    zoneId: 'lang_tuyet',
    titleVi: 'Đồi Hội Mùa Gặt & Sương Băng',
    perkSummaryVi: '+15% tỉ lệ Đột Biến Băng Tinh/Pha Lê & +15% điểm Mỹ Quan lễ hội',
    badgeEmoji: '❄️',
    mutationBonusAdd: 0.15,
    beautyMult: 1.15,
  },
  vuon_thao_duoc: {
    zoneId: 'vuon_thao_duoc',
    titleVi: 'Phố Nghệ Nhân Hogsmeade',
    perkSummaryVi: 'Xưởng bánh, kẹo & Bia Bơ đặt tại ngõ Hogsmeade nhanh hơn −15%',
    badgeEmoji: '🍺',
    workshopTimeMult: 0.85,
    beautyMult: 1.10,
  },
  ham_gringotts: {
    zoneId: 'ham_gringotts',
    titleVi: 'Vườn Nhà Kính Bà Sprout',
    perkSummaryVi: 'Hoa cảnh & Thảo mộc phép: −15% giờ chín + 25% cơ hội ra thêm +1 sản phẩm!',
    badgeEmoji: '🪴',
    cropTimeMult: 0.85,
    targetCropFamilies: ['flower', 'magical'],
    cropYieldBonusChance: 0.25,
  },
  san_quidditch: {
    zoneId: 'san_quidditch',
    titleVi: 'Đồi Gió Cối Xay Lúa Mạch',
    perkSummaryVi: 'Ngũ cốc −15% giờ chín & Xưởng xay bột/nướng bánh −12% thời gian',
    badgeEmoji: '🌾',
    cropTimeMult: 0.85,
    targetCropFamilies: ['grain'],
    workshopTimeMult: 0.88,
  },
  thung_lung_rong: {
    zoneId: 'thung_lung_rong',
    titleVi: 'Đất Rừng Cấm Bác Hagrid',
    perkSummaryVi: 'Đồng Cỏ Thú −15% giờ chín & +20% cân nặng Quả Khổng Lồ (kg)!',
    badgeEmoji: '🎃',
    pastureTimeMult: 0.85,
    trophyWeightBonus: 0.20,
    cropYieldBonusChance: 0.20,
  },
  lau_dai_hogwarts: {
    zoneId: 'lau_dai_hogwarts',
    titleVi: 'Quảng Trường Đại Lễ Hogwarts',
    perkSummaryVi: '+25% điểm Mỹ Quan & −10% giờ sản xuất mọi xưởng quanh quảng trường',
    badgeEmoji: '🏰',
    beautyMult: 1.25,
    workshopTimeMult: 0.90,
  },
  ho_sen_ngoc: {
    zoneId: 'ho_sen_ngoc',
    titleVi: 'Thủy Vực Hồ Sen Ngọc',
    perkSummaryVi: 'Cây trồng & hoa −15% giờ chín + +20% tỉ lệ Đột Biến Sương Biển Ngọc!',
    badgeEmoji: '🪷',
    cropTimeMult: 0.85,
    mutationBonusAdd: 0.20,
    beautyMult: 1.20,
  },
  vinh_bien_cornish: {
    zoneId: 'vinh_bien_cornish',
    titleVi: 'Gió Biển Hải Đăng Cornish',
    perkSummaryVi: 'Xưởng ven biển −15% thời gian & +18% tỉ lệ Đột Biến + +20% Mỹ Quan!',
    badgeEmoji: '⚓',
    workshopTimeMult: 0.85,
    mutationBonusAdd: 0.18,
    beautyMult: 1.20,
  },
};

export function getZoneBiomeBonus(zoneId: ZoneId): ZoneBiomeBonusDef {
  return ZONE_BIOME_BONUSES[zoneId] ?? ZONE_BIOME_BONUSES.ga_hogsmeade;
}

export function getBiomeBonusAtTile(gx: number, gy: number): ZoneBiomeBonusDef {
  const z = getZoneAt(gx, gy);
  return getZoneBiomeBonus(z.id);
}

export interface AdjacencySynergyTag {
  id: string;
  labelVi: string;
  bonusTextVi: string;
}

export interface BuildingMapSynergyReport {
  zoneId: ZoneId;
  biome: ZoneBiomeBonusDef;
  cropTimeMult: number;
  workshopTimeMult: number;
  pastureTimeMult: number;
  mutationBonusAdd: number;
  trophyWeightBonus: number;
  cropYieldBonusChance: number;
  adjacencyTags: AdjacencySynergyTag[];
}

function tileDistance(a: Pick<PlacedBuilding, 'gx' | 'gy'>, b: Pick<PlacedBuilding, 'gx' | 'gy'>): number {
  return Math.hypot(a.gx - b.gx, a.gy - b.gy);
}

/**
 * Tính tổng hợp Bản Sắc Sinh Thái 12 vùng (Biome) + Hiệu Ứng Cụm Công Trình Liền Kề (Adjacency Synergy)
 * cho bất kỳ công trình / thửa ruộng / đồng cỏ / xưởng nào trên bản đồ 88×88.
 */
export function computeBuildingMapSynergy(
  state: GameState,
  building: PlacedBuilding,
  cropIdForCheck?: string,
  nowMs = gameNow()
): BuildingMapSynergyReport {
  const biome = getBiomeBonusAtTile(building.gx, building.gy);
  const item = getCatalogItem(building.itemId);
  const tags: AdjacencySynergyTag[] = [];

  let cropTimeMult = 1.0;
  let workshopTimeMult = biome.workshopTimeMult ?? 1.0;
  let pastureTimeMult = biome.pastureTimeMult ?? 1.0;
  let mutationBonusAdd = biome.mutationBonusAdd ?? 0;
  let trophyWeightBonus = biome.trophyWeightBonus ?? 0;
  const cropYieldBonusChance = biome.cropYieldBonusChance ?? 0;

  if (biome.cropTimeMult) {
    const cid = cropIdForCheck ?? building.cropId;
    if (!biome.targetCropFamilies) {
      cropTimeMult *= biome.cropTimeMult;
    } else if (cid) {
      const fam = getCropFamily(cid as Parameters<typeof getCropFamily>[0]);
      if (biome.targetCropFamilies.includes(fam)) {
        cropTimeMult *= biome.cropTimeMult;
      }
    }
  }

  // Adjacency checks across placed finished buildings
  let nearMillOrBakery = false;
  let nearBarnOrWaterwheel = false;
  let nearFlowerForApiary = 0;
  let nearDecorCount = 0;
  let nearPastureSupport = false;

  for (const other of state.buildings) {
    if (other.uid === building.uid) continue;
    if (other.constructEndsAt > nowMs) continue;
    const dist = tileDistance(building, other);
    if (dist > 7.5) continue;
    const oItem = getCatalogItem(other.itemId);
    if (!oItem) continue;

    if (
      dist <= 5.5 &&
      (other.itemId.includes('windmill') ||
        other.itemId.includes('bakery') ||
        other.itemId.includes('flour') ||
        oItem.workshopGroupId === 'bakery' ||
        oItem.workshopGroupId === 'mill')
    ) {
      nearMillOrBakery = true;
    }
    if (
      dist <= 6.5 &&
      (other.itemId.includes('barn') ||
        other.itemId.includes('waterwheel') ||
        other.itemId.includes('well') ||
        other.itemId === 'arthur_ford_shed')
    ) {
      nearBarnOrWaterwheel = true;
    }
    if (dist <= 6.5 && (other.itemId.includes('flower') || oItem.connectableGroup === 'flower_garden')) {
      nearFlowerForApiary += 1;
    }
    if (dist <= 4.5 && oItem.category === 'decor') {
      nearDecorCount += 1;
    }
    if (
      dist <= 6.5 &&
      (other.itemId.includes('hagrid') ||
        other.itemId.includes('barn') ||
        other.itemId.includes('well') ||
        other.itemId.includes('pond'))
    ) {
      nearPastureSupport = true;
    }
  }

  if (item?.isFarmlandPlot && nearMillOrBakery) {
    cropTimeMult *= 0.90;
    tags.push({
      id: 'plot_near_mill',
      labelVi: 'Cụm Đồng Lúa ↔ Cối Xay / Lò Bánh',
      bonusTextVi: '−10% giờ chín',
    });
  }
  if (item?.workshopGroupId && nearBarnOrWaterwheel) {
    workshopTimeMult *= 0.90;
    tags.push({
      id: 'workshop_near_barn',
      labelVi: 'Cụm Xưởng ↔ Kho / Guồng Nước',
      bonusTextVi: '−10% giờ sản xuất',
    });
  }
  if (item?.isAnimalPasturePlot && nearPastureSupport) {
    pastureTimeMult *= 0.88;
    tags.push({
      id: 'pasture_near_support',
      labelVi: 'Cụm Đồng Cỏ ↔ Chòi / Giếng Nước',
      bonusTextVi: '−12% giờ chăm thú',
    });
  }
  if (building.itemId === 'burrow_cider_apiary' && nearFlowerForApiary > 0) {
    // Pollination speed bonus (-5%..-25%) is already applied by computeApiaryPollinationInfo;
    // surface the cluster badge & add a subtle mutation/beauty aura without double-dipping speed!
    mutationBonusAdd += Math.min(0.15, nearFlowerForApiary * 0.03);
    tags.push({
      id: 'apiary_near_flowers',
      labelVi: `Cụm Tổ Ong ↔ ${nearFlowerForApiary} Vườn Hoa`,
      bonusTextVi: 'Thụ Phấn Vàng kích hoạt',
    });
  }
  if (nearDecorCount >= 3) {
    mutationBonusAdd += 0.08;
    trophyWeightBonus += 0.08;
    tags.push({
      id: 'scenic_decor_cluster',
      labelVi: `Cụm Cảnh Quan Đẹp (${nearDecorCount} tiểu cảnh)`,
      bonusTextVi: '+8% Đột Biến & Cân Nặng',
    });
  }

  return {
    zoneId: biome.zoneId,
    biome,
    cropTimeMult: Math.max(0.65, cropTimeMult),
    workshopTimeMult: Math.max(0.65, workshopTimeMult),
    pastureTimeMult: Math.max(0.65, pastureTimeMult),
    mutationBonusAdd: Math.min(0.45, mutationBonusAdd),
    trophyWeightBonus: Math.min(0.45, trophyWeightBonus),
    cropYieldBonusChance,
    adjacencyTags: tags,
  };
}

export interface ValleyBeautyScoreReport {
  totalScore: number;
  decorDiversityCount: number;
  zoneCoverageCount: number;
  synergyClustersCount: number;
  wondersScore: number;
  visitorSickleBonusPct: number; // 0..20%
  rankTitleVi: string;
}

/**
 * Chấm Chỉ Số Mỹ Quan & Quy Hoạch toàn thung lũng 88×88
 * (dùng cho buff Khách Ghé Cổng + Đấu Trường Vườn Đẹp Hàng Tuần!).
 */
export function computeValleyBeautyScore(state: GameState): ValleyBeautyScoreReport {
  const uniqueDecorIds = new Set<string>();
  const usedZones = new Set<ZoneId>();
  let decorCount = 0;
  let biomeMultSum = 0;
  let synergyClustersCount = 0;

  for (const b of state.buildings) {
    const z = getZoneAt(b.gx, b.gy);
    usedZones.add(z.id);
    const it = getCatalogItem(b.itemId);
    if (!it) continue;
    if (it.category === 'decor') {
      decorCount += 1;
      uniqueDecorIds.add(b.itemId);
      biomeMultSum += ZONE_BIOME_BONUSES[z.id]?.beautyMult ?? 1.0;
    }
  }

  // Count active synergy pairs (sampled cleanly up to O(N) via simple nearby check on farms/workshops)
  const workshopsOrPlots = state.buildings.slice(0, 120);
  for (const b of workshopsOrPlots) {
    const it = getCatalogItem(b.itemId);
    if (!it || (!it.isFarmlandPlot && !it.workshopGroupId && !it.isAnimalPasturePlot)) continue;
    if (computeBuildingMapSynergy(state, b).adjacencyTags.length > 0) {
      synergyClustersCount += 1;
    }
  }

  const wonderLevels = Object.values(state.valleyWonders?.levels ?? {}).reduce(
    (acc, v) => acc + Math.max(0, Math.floor(v || 0)),
    0
  );
  const wondersScore = wonderLevels * 120;
  const avgBeautyMult = decorCount > 0 ? biomeMultSum / decorCount : 1.0;

  const baseDecorScore = Math.round((uniqueDecorIds.size * 35 + Math.min(120, decorCount) * 8) * avgBeautyMult);
  const zoneScore = usedZones.size * 65;
  const clusterScore = Math.min(40, synergyClustersCount) * 18;
  const totalScore = Math.max(0, baseDecorScore + zoneScore + clusterScore + wondersScore);

  const visitorSickleBonusPct = Math.min(20, Math.floor(totalScore / 150));
  const rankTitleVi =
    totalScore >= 3500
      ? 'Kỳ Quan Tuyệt Tác Hogwarts'
      : totalScore >= 2000
        ? 'Điền Trang Hoàng Gia'
        : totalScore >= 1000
          ? 'Thung Lũng Trù Phú'
          : totalScore >= 400
            ? 'Khu Vườn Ấm Áp'
            : 'Điền Trang Khởi Sắc';

  return {
    totalScore,
    decorDiversityCount: uniqueDecorIds.size,
    zoneCoverageCount: usedZones.size,
    synergyClustersCount,
    wondersScore,
    visitorSickleBonusPct,
    rankTitleVi,
  };
}
