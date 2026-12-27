import { gameNow } from './gameClock';
import { FARM_CROPS, getCatalogItem } from '../data/catalog';
import { GRID_SIZE } from '../data/zones';
import type { FarmCropId, GameState, PlacedBuilding } from '../types/game';
import { APIARY_POLLINATION_RADIUS_TILES } from './hayDay2026Depth';
import { computeBuildingMapSynergy } from './valleyMapSynergy';
import type { ParkSimulation } from './simulation';

function isSquadActiveAndUnlocked(
  state: GameState,
  memberId: 'hippogriff' | 'unicorn',
  minLevel: number,
  habitatId: string
): boolean {
  const alch = state.valleyAlchemy;
  if (!alch || !alch.activeSquadIds.includes(memberId)) return false;
  if (state.sandboxMode || (state.level ?? 1) >= minLevel) return true;
  if (state.buildings.some((b) => b.itemId === habitatId)) return true;
  const morphs = state.suitcase?.discoveredMorphs ?? [];
  return morphs.some((m) => m.startsWith(`${habitatId}:`));
}

export type CropGrowthVariant = 'normal' | 'silver' | 'golden' | 'rainbow';

export type CropEnvMutationId =
  | 'wet'
  | 'chilled'
  | 'frozen'
  | 'pollinated'
  | 'seamist'
  | 'moonlit'
  | 'shocked'
  | 'celestial';

export type CropSizeRank = 'normal' | 'large' | 'giant' | 'titanic';

export type GardenGearKind =
  | 'sprinkler_basic'
  | 'sprinkler_silver'
  | 'sprinkler_master'
  | 'lightning_rod'
  | 'star_caller'
  | 'harvest_trowel'
  | 'favorite_lock';

export interface TrophyHarvestItem {
  id: string;
  cropId: FarmCropId;
  weightKg: number;
  sizeRank: CropSizeRank;
  variant: CropGrowthVariant;
  mutations: CropEnvMutationId[];
  sellValue: number;
  harvestedAt: number;
  locked: boolean;
}

export interface PlacedGardenGear {
  id: string;
  kind: 'sprinkler_basic' | 'sprinkler_silver' | 'sprinkler_master' | 'lightning_rod' | 'star_caller';
  gx: number;
  gy: number;
  placedAt: number;
  expiresAt: number;
  chargesLeft: number;
}

export interface GrowGardenState {
  trophyHarvests: TrophyHarvestItem[];
  cropMaxWeightKg: Partial<Record<FarmCropId, number>>;
  gearInventory: Partial<Record<GardenGearKind, number>>;
  placedGear: PlacedGardenGear[];
  seedStockSlotKey: number;
  seedStockPurchased: Record<string, number>;
  gearStockSlotKey: number;
  gearStockPurchased: Record<string, number>;
  totalMutationsHarvested: number;
  totalGiantHarvests: number;
  totalTrophySickleEarned: number;
  eliteSeedGenetics: Partial<Record<FarmCropId, number>>;
  lastWeatherMutationTickAt: number;
}

export const MAX_TROPHY_HARVESTS = 40;
export const MAX_PLACED_GARDEN_GEAR = 24;
export const STOCK_ROTATION_WINDOW_MS = 5 * 60_000; // 5 phút đổi kho 1 lần chuẩn Grow a Garden
export const STARFALL_CYCLE_MS = 2 * 3600_000; // 2 giờ 1 đợt Mưa Sao Băng
export const STARFALL_DURATION_MS = 10 * 60_000; // kéo dài 10 phút

export interface VariantMeta {
  id: CropGrowthVariant;
  labelVi: string;
  mult: number;
  color: string;
}

export const CROP_VARIANT_META: Record<CropGrowthVariant, VariantMeta> = {
  normal: { id: 'normal', labelVi: 'Thường', mult: 1.0, color: '#94a3b8' },
  silver: { id: 'silver', labelVi: 'Ánh Bạc', mult: 2.5, color: '#cbd5e1' },
  golden: { id: 'golden', labelVi: 'Hoàng Kim', mult: 5.0, color: '#facc15' },
  rainbow: { id: 'rainbow', labelVi: 'Cầu Vồng Phép', mult: 10.0, color: '#f472b6' },
};

export interface EnvMutationMeta {
  id: CropEnvMutationId;
  labelVi: string;
  bonusAdd: number;
  color: string;
  triggerHintVi: string;
}

export const CROP_ENV_MUTATION_META: Record<CropEnvMutationId, EnvMutationMeta> = {
  wet: { id: 'wet', labelVi: 'Đẫm Mưa', bonusAdd: 0.5, color: '#38bdf8', triggerHintVi: 'Mưa hoặc Vòi Phun Sương' },
  chilled: { id: 'chilled', labelVi: 'Băng Tinh', bonusAdd: 0.8, color: '#bae6fd', triggerHintVi: 'Tuyết rơi / Mùa Yule' },
  frozen: { id: 'frozen', labelVi: 'Pha Lê Băng', bonusAdd: 2.2, color: '#7dd3fc', triggerHintVi: 'Hợp nhất Đẫm Mưa + Băng Tinh' },
  pollinated: { id: 'pollinated', labelVi: 'Thụ Phấn Vàng', bonusAdd: 1.2, color: '#fde047', triggerHintVi: 'Gần Tổ Ong Vườn Đồi' },
  seamist: { id: 'seamist', labelVi: 'Sương Biển Ngọc', bonusAdd: 1.5, color: '#2dd4bf', triggerHintVi: 'Gần Hồ Sen Ngọc / Biển Cornish' },
  moonlit: { id: 'moonlit', labelVi: 'Nguyệt Quang', bonusAdd: 1.5, color: '#c084fc', triggerHintVi: 'Ban đêm / Đom Đóm' },
  shocked: { id: 'shocked', labelVi: 'Lôi Điện', bonusAdd: 3.0, color: '#f59e0b', triggerHintVi: 'Giông sét hoặc Cột Thu Lôi' },
  celestial: { id: 'celestial', labelVi: 'Tinh Tú', bonusAdd: 5.0, color: '#e879f9', triggerHintVi: 'Mưa Sao Băng hoặc Đài Sao Băng' },
};

export interface GardenGearMeta {
  kind: GardenGearKind;
  nameVi: string;
  descVi: string;
  iconKey: string;
  costSickle: number;
  unlockLevel: number;
  stockQty: number;
  stockChance: number;
  placeable: boolean;
  radiusTiles: number;
  durationMs: number;
  charges: number;
  speedBoostMult: number;
  weightBoostMult: number;
  variantChanceBonus: number;
}

export const GARDEN_GEAR_CATALOG: Record<GardenGearKind, GardenGearMeta> = {
  sprinkler_basic: {
    kind: 'sprinkler_basic',
    nameVi: 'Vòi Phun Sương Đồng',
    descVi: 'Phun sương 3×3 trong 15 phút: tự gắn Đẫm Mưa, lớn nhanh +30%, quả nặng hơn +35%.',
    iconKey: 'prop_sprinkler_magic',
    costSickle: 700,
    unlockLevel: 1,
    stockQty: 3,
    stockChance: 1.0,
    placeable: true,
    radiusTiles: 2,
    durationMs: 15 * 60_000,
    charges: 1,
    speedBoostMult: 0.70,
    weightBoostMult: 1.35,
    variantChanceBonus: 0.05,
  },
  sprinkler_silver: {
    kind: 'sprinkler_silver',
    nameVi: 'Vòi Phun Sương Bạc',
    descVi: 'Phun sương 3×3 trong 25 phút: lớn nhanh +45%, quả nặng +65%, tăng mạnh biến thể Bạc/Hoàng Kim.',
    iconKey: 'prop_sprinkler_magic',
    costSickle: 1_600,
    unlockLevel: 5,
    stockQty: 2,
    stockChance: 0.78,
    placeable: true,
    radiusTiles: 3,
    durationMs: 25 * 60_000,
    charges: 1,
    speedBoostMult: 0.55,
    weightBoostMult: 1.65,
    variantChanceBonus: 0.14,
  },
  sprinkler_master: {
    kind: 'sprinkler_master',
    nameVi: 'Vòi Phun Sương Đại Phù Thủy',
    descVi: 'Phủ rộng 5×5 trong 40 phút: lớn nhanh +55%, dễ ra quả Kỳ Quan ×3 & đột biến Hoàng Kim / Cầu Vồng!',
    iconKey: 'prop_sprinkler_magic',
    costSickle: 3_900,
    unlockLevel: 15,
    stockQty: 1,
    stockChance: 0.45,
    placeable: true,
    radiusTiles: 4,
    durationMs: 40 * 60_000,
    charges: 1,
    speedBoostMult: 0.45,
    weightBoostMult: 2.15,
    variantChanceBonus: 0.30,
  },
  lightning_rod: {
    kind: 'lightning_rod',
    nameVi: 'Cột Thu Lôi Ông Arthur',
    descVi: 'Đặt cạnh luống quý (4×4, 3 tia sét): hút thẳng sét khi trời giông để ép đột biến Lôi Điện (+3.0×)!',
    iconKey: 'prop_lightning_rod',
    costSickle: 2_300,
    unlockLevel: 8,
    stockQty: 2,
    stockChance: 0.65,
    placeable: true,
    radiusTiles: 3,
    durationMs: 60 * 60_000,
    charges: 3,
    speedBoostMult: 1.0,
    weightBoostMult: 1.10,
    variantChanceBonus: 0.04,
  },
  star_caller: {
    kind: 'star_caller',
    nameVi: 'Đài Gọi Sao Băng',
    descVi: 'Đặt cạnh luống quý (4×4, 3 lượt sao): gọi sao băng trong đêm hoặc Starfall để ép đột biến Tinh Tú (+5.0×)!',
    iconKey: 'ui_icon_crop_starfall_blossom',
    costSickle: 3_400,
    unlockLevel: 18,
    stockQty: 1,
    stockChance: 0.48,
    placeable: true,
    radiusTiles: 3,
    durationMs: 60 * 60_000,
    charges: 3,
    speedBoostMult: 1.0,
    weightBoostMult: 1.15,
    variantChanceBonus: 0.08,
  },
  harvest_trowel: {
    kind: 'harvest_trowel',
    nameVi: 'Xẻng Di Dời Cây Nguyên Vẹn',
    descVi: 'Chuyển cây đa thu hoạch hoặc cây đang giữ đột biến sang luống khác mà không mất đột biến.',
    iconKey: 'ui_icon_hammer_wand',
    costSickle: 475,
    unlockLevel: 2,
    stockQty: 4,
    stockChance: 0.92,
    placeable: false,
    radiusTiles: 0,
    durationMs: 0,
    charges: 1,
    speedBoostMult: 1.0,
    weightBoostMult: 1.0,
    variantChanceBonus: 0,
  },
  favorite_lock: {
    kind: 'favorite_lock',
    nameVi: 'Bùa Khóa Yêu Thích',
    descVi: 'Khóa luống quý tránh gặt nhầm để nuôi thêm đột biến, hoặc khóa vật phẩm trong Tủ Quý.',
    iconKey: 'ui_lock',
    costSickle: 300,
    unlockLevel: 1,
    stockQty: 5,
    stockChance: 1.0,
    placeable: false,
    radiusTiles: 0,
    durationMs: 0,
    charges: 1,
    speedBoostMult: 1.0,
    weightBoostMult: 1.0,
    variantChanceBonus: 0,
  },
};

export const GARDEN_GEAR_ORDER: readonly GardenGearKind[] = [
  'sprinkler_basic',
  'sprinkler_silver',
  'sprinkler_master',
  'lightning_rod',
  'star_caller',
  'harvest_trowel',
  'favorite_lock',
];

function hashU32(seed: number): number {
  let x = (seed ^ 0x9e3779b9) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
}

function hashFloat01(seed: number): number {
  return hashU32(seed) / 4294967296;
}

export function createInitialGrowGardenState(): GrowGardenState {
  return {
    trophyHarvests: [],
    cropMaxWeightKg: {},
    gearInventory: {
      sprinkler_basic: 1,
      favorite_lock: 2,
    },
    placedGear: [],
    seedStockSlotKey: 0,
    seedStockPurchased: {},
    gearStockSlotKey: 0,
    gearStockPurchased: {},
    totalMutationsHarvested: 0,
    totalGiantHarvests: 0,
    totalTrophySickleEarned: 0,
    eliteSeedGenetics: {},
    lastWeatherMutationTickAt: 0,
  };
}

export function sanitizeGrowGardenState(raw: Partial<GrowGardenState> | undefined | null): GrowGardenState {
  const base = createInitialGrowGardenState();
  if (!raw || typeof raw !== 'object') return base;

  const trophyHarvests: TrophyHarvestItem[] = Array.isArray(raw.trophyHarvests)
    ? raw.trophyHarvests
        .filter((t): t is TrophyHarvestItem => Boolean(t && typeof t === 'object' && t.cropId in FARM_CROPS))
        .slice(0, MAX_TROPHY_HARVESTS)
        .map((t) => ({
          id: String(t.id || `tr_${gameNow()}`).slice(0, 48),
          cropId: t.cropId,
          weightKg: Math.max(0.1, Math.min(999, Math.round((Number(t.weightKg) || 1) * 100) / 100)),
          sizeRank:
            t.sizeRank === 'titanic' || t.sizeRank === 'giant' || t.sizeRank === 'large'
              ? t.sizeRank
              : 'normal',
          variant:
            t.variant === 'rainbow' || t.variant === 'golden' || t.variant === 'silver'
              ? t.variant
              : 'normal',
          mutations: Array.isArray(t.mutations)
            ? Array.from(
                new Set(
                  t.mutations.filter((m): m is CropEnvMutationId => m in CROP_ENV_MUTATION_META)
                )
              )
            : [],
          sellValue: Math.max(1, Math.min(MAX_TROPHY_SELL_VALUE, Math.round(Number(t.sellValue) || 10))),
          harvestedAt: Math.max(0, Math.round(Number(t.harvestedAt) || 0)),
          locked: Boolean(t.locked),
        }))
    : [];

  const cropMaxWeightKg: Partial<Record<FarmCropId, number>> = {};
  if (raw.cropMaxWeightKg && typeof raw.cropMaxWeightKg === 'object') {
    for (const [k, v] of Object.entries(raw.cropMaxWeightKg)) {
      if (k in FARM_CROPS && typeof v === 'number' && Number.isFinite(v) && v > 0) {
        cropMaxWeightKg[k as FarmCropId] = Math.min(999, Math.round(v * 100) / 100);
      }
    }
  }

  const gearInventory: Partial<Record<GardenGearKind, number>> = {};
  if (raw.gearInventory && typeof raw.gearInventory === 'object') {
    for (const [k, v] of Object.entries(raw.gearInventory)) {
      if (k in GARDEN_GEAR_CATALOG && typeof v === 'number' && Number.isFinite(v) && v > 0) {
        gearInventory[k as GardenGearKind] = Math.min(99, Math.floor(v));
      }
    }
  }

  const placedGear: PlacedGardenGear[] = Array.isArray(raw.placedGear)
    ? raw.placedGear
        .filter((g): g is PlacedGardenGear => Boolean(g && typeof g === 'object' && g.kind in GARDEN_GEAR_CATALOG))
        .slice(0, MAX_PLACED_GARDEN_GEAR)
        .map((g) => ({
          id: String(g.id || `gr_${g.gx}_${g.gy}`).slice(0, 48),
          kind: g.kind,
          gx: Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(Number(g.gx) || 0))),
          gy: Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(Number(g.gy) || 0))),
          placedAt: Math.max(0, Math.round(Number(g.placedAt) || 0)),
          expiresAt: Math.max(0, Math.round(Number(g.expiresAt) || 0)),
          chargesLeft: Math.max(0, Math.min(10, Math.floor(Number(g.chargesLeft) || 0))),
        }))
    : [];

  const eliteSeedGenetics: Partial<Record<FarmCropId, number>> = {};
  if (raw.eliteSeedGenetics && typeof raw.eliteSeedGenetics === 'object') {
    for (const [k, v] of Object.entries(raw.eliteSeedGenetics)) {
      if (k in FARM_CROPS && typeof v === 'number' && Number.isFinite(v) && v > 0) {
        eliteSeedGenetics[k as FarmCropId] = Math.min(99, Math.floor(v));
      }
    }
  }

  return {
    trophyHarvests,
    cropMaxWeightKg,
    gearInventory,
    placedGear,
    seedStockSlotKey: Math.max(0, Math.floor(Number(raw.seedStockSlotKey) || 0)),
    seedStockPurchased:
      raw.seedStockPurchased && typeof raw.seedStockPurchased === 'object'
        ? Object.fromEntries(
            Object.entries(raw.seedStockPurchased)
              .filter(([, v]) => typeof v === 'number' && Number.isFinite(v) && v > 0)
              .map(([k, v]) => [k, Math.min(99, Math.floor(v))])
          )
        : {},
    gearStockSlotKey: Math.max(0, Math.floor(Number(raw.gearStockSlotKey) || 0)),
    gearStockPurchased:
      raw.gearStockPurchased && typeof raw.gearStockPurchased === 'object'
        ? Object.fromEntries(
            Object.entries(raw.gearStockPurchased)
              .filter(([, v]) => typeof v === 'number' && Number.isFinite(v) && v > 0)
              .map(([k, v]) => [k, Math.min(99, Math.floor(v))])
          )
        : {},
    totalMutationsHarvested: Math.max(0, Math.floor(Number(raw.totalMutationsHarvested) || 0)),
    totalGiantHarvests: Math.max(0, Math.floor(Number(raw.totalGiantHarvests) || 0)),
    totalTrophySickleEarned: Math.max(0, Math.floor(Number(raw.totalTrophySickleEarned) || 0)),
    eliteSeedGenetics,
    lastWeatherMutationTickAt: Math.max(0, Math.round(Number(raw.lastWeatherMutationTickAt) || 0)),
  };
}

export function ensureGrowGardenState(stateOrSim: ParkSimulation | GameState): GrowGardenState {
  const st = 'state' in stateOrSim ? stateOrSim.state : stateOrSim;
  if (!st.growGarden || typeof st.growGarden !== 'object') {
    st.growGarden = createInitialGrowGardenState();
  }
  return st.growGarden;
}

export function getStockWindowInfo(nowMs = gameNow()): { slotKey: number; remainingSec: number } {
  const slotKey = Math.floor(nowMs / STOCK_ROTATION_WINDOW_MS);
  const nextAt = (slotKey + 1) * STOCK_ROTATION_WINDOW_MS;
  return {
    slotKey,
    remainingSec: Math.max(1, Math.ceil((nextAt - nowMs) / 1000)),
  };
}

export function isStarfallEventActive(nowMs = gameNow()): { active: boolean; remainingSec: number } {
  const posInCycle = ((nowMs % STARFALL_CYCLE_MS) + STARFALL_CYCLE_MS) % STARFALL_CYCLE_MS;
  if (posInCycle < STARFALL_DURATION_MS) {
    return { active: true, remainingSec: Math.ceil((STARFALL_DURATION_MS - posInCycle) / 1000) };
  }
  return { active: false, remainingSec: Math.ceil((STARFALL_CYCLE_MS - posInCycle) / 1000) };
}

export function getCropBaseWeightKg(cropId: FarmCropId): number {
  const meta = FARM_CROPS[cropId];
  if (meta?.baseWeightKg && meta.baseWeightKg > 0) return meta.baseWeightKg;
  if (cropId === 'garden_pumpkin') return 6.5;
  if (cropId === 'crisp_cabbage') return 2.4;
  if (cropId === 'burrow_apple' || cropId === 'burrow_potato') return 1.5;
  if (cropId === 'ottery_wheat') return 0.9;
  return 1.2;
}

export function classifyCropSizeRank(weightKg: number, baseWeightKg: number): CropSizeRank {
  const ratio = weightKg / Math.max(0.1, baseWeightKg);
  if (ratio >= 3.5) return 'titanic';
  if (ratio >= 2.4) return 'giant';
  if (ratio >= 1.6) return 'large';
  return 'normal';
}

export function getSizeRankLabelVi(rank: CropSizeRank): string {
  switch (rank) {
    case 'titanic':
      return 'Kỳ Quan';
    case 'giant':
      return 'Khổng Lồ';
    case 'large':
      return 'Cỡ Lớn';
    default:
      return 'Thường';
  }
}

/** Merge compatible environmental mutations (wet + chilled => frozen!). */
export function mergeCropEnvMutations(
  current: readonly CropEnvMutationId[],
  added: CropEnvMutationId
): CropEnvMutationId[] {
  const set = new Set<CropEnvMutationId>(current);
  if (added === 'frozen') {
    set.delete('wet');
    set.delete('chilled');
    set.add('frozen');
  } else if (added === 'wet') {
    if (set.has('chilled')) {
      set.delete('chilled');
      set.add('frozen');
    } else if (!set.has('frozen')) {
      set.add('wet');
    }
  } else if (added === 'chilled') {
    if (set.has('wet')) {
      set.delete('wet');
      set.add('frozen');
    } else if (!set.has('frozen')) {
      set.add('chilled');
    }
  } else {
    set.add(added);
  }
  return Array.from(set);
}

/** Trần giá bán tối đa mỗi nông sản quý trong Tủ Quý để tránh nhảy tiền đột biến ở cấp cao. */
export const MAX_TROPHY_SELL_VALUE = 2_500;

/**
 * Exact Grow a Garden 2-channel value multiplier:
 *   VariantMult × (1 + Σ EnvBonus)
 *   × (weightKg / baseWeightKg)^1.5
 * Safely clamped to `min(2_500, 400 + min(100, level) * 21)` Sickle per trophy so HPVN `verifyFarmEconomyDelta` stays 100% green.
 */
export function computeGrowGardenMultiplier(
  variant: CropGrowthVariant,
  mutations: readonly CropEnvMutationId[]
): number {
  const vMult = CROP_VARIANT_META[variant]?.mult ?? 1.0;
  let envAdd = 0;
  for (const m of mutations) {
    envAdd += CROP_ENV_MUTATION_META[m]?.bonusAdd ?? 0;
  }
  return Number((vMult * (1 + envAdd)).toFixed(2));
}

export function computeTrophySellValue(
  cropId: FarmCropId,
  weightKg: number,
  variant: CropGrowthVariant,
  mutations: readonly CropEnvMutationId[],
  playerLevel = 1
): number {
  const meta = FARM_CROPS[cropId];
  const baseVal = Math.max(3, meta?.sellValue ?? 6);
  const baseKg = getCropBaseWeightKg(cropId);
  const weightRatio = Math.max(0.5, weightKg / Math.max(0.1, baseKg));
  const weightFactor = Math.pow(weightRatio, 1.5);
  const mutMult = computeGrowGardenMultiplier(variant, mutations);
  const raw = Math.round(baseVal * weightFactor * mutMult);
  const safeLevel = Number.isFinite(playerLevel) ? Math.floor(playerLevel) : 1;
  const clampedLv = Math.min(100, Math.max(1, safeLevel));
  const safeCap = Math.min(MAX_TROPHY_SELL_VALUE, 400 + clampedLv * 21);
  return Math.max(baseVal, Math.min(safeCap, raw));
}

export interface RotatingSeedOffer {
  cropId: FarmCropId;
  qtyTotal: number;
  qtyLeft: number;
  unitCost: number;
  inStock: boolean;
  isRareMultiHarvest: boolean;
}

const ROTATING_SEED_POOL: ReadonlyArray<{ cropId: FarmCropId; maxQty: number; chance: number; discountMult: number }> = [
  { cropId: 'ottery_wheat', maxQty: 12, chance: 1.0, discountMult: 0.9 },
  { cropId: 'honey_carrot', maxQty: 10, chance: 1.0, discountMult: 0.9 },
  { cropId: 'garden_pumpkin', maxQty: 8, chance: 0.95, discountMult: 0.92 },
  { cropId: 'ruby_strawberry', maxQty: 6, chance: 0.85, discountMult: 0.92 },
  { cropId: 'giant_beanstalk', maxQty: 3, chance: 0.72, discountMult: 1.0 },
  { cropId: 'jade_lotus', maxQty: 3, chance: 0.65, discountMult: 1.0 },
  { cropId: 'golden_coconut', maxQty: 3, chance: 0.58, discountMult: 1.0 },
  { cropId: 'coral_pineapple', maxQty: 2, chance: 0.52, discountMult: 1.0 },
  { cropId: 'moon_kelp', maxQty: 2, chance: 0.44, discountMult: 1.0 },
  { cropId: 'starfall_blossom', maxQty: 1, chance: 0.28, discountMult: 1.0 },
];

export function getRotatingSeedStock(sim: ParkSimulation, nowMs = gameNow()): {
  slotKey: number;
  remainingSec: number;
  offers: RotatingSeedOffer[];
} {
  const gg = ensureGrowGardenState(sim);
  const { slotKey, remainingSec } = getStockWindowInfo(nowMs);
  const purchasedMap = gg.seedStockSlotKey === slotKey ? gg.seedStockPurchased : {};
  const level = sim.state.level ?? 1;

  const offers: RotatingSeedOffer[] = ROTATING_SEED_POOL.map((row, idx) => {
    const meta = FARM_CROPS[row.cropId];
    const roll = hashFloat01(slotKey * 2654435761 + idx * 977 + 17);
    const unlocked = sim.state.sandboxMode || level >= meta.unlockLevel;
    const inStock = unlocked && (row.chance >= 1.0 || roll <= row.chance);
    const qtyTotal = inStock ? Math.max(1, Math.ceil(row.maxQty * (0.5 + 0.5 * hashFloat01(slotKey * 131 + idx)))) : 0;
    const bought = purchasedMap[row.cropId] ?? 0;
    return {
      cropId: row.cropId,
      qtyTotal,
      qtyLeft: Math.max(0, qtyTotal - bought),
      unitCost: Math.max(2, Math.round(meta.seedCost * row.discountMult)),
      inStock,
      isRareMultiHarvest: Boolean(meta.multiHarvest),
    };
  });

  return { slotKey, remainingSec, offers };
}

export function buyFromRotatingSeedStock(
  sim: ParkSimulation,
  cropId: FarmCropId,
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Không thể mua hạt khi đang thăm nhà bạn bè!' };
  const gg = ensureGrowGardenState(sim);
  const stock = getRotatingSeedStock(sim, nowMs);
  if (gg.seedStockSlotKey !== stock.slotKey) {
    gg.seedStockSlotKey = stock.slotKey;
    gg.seedStockPurchased = {};
  }
  const offer = stock.offers.find((o) => o.cropId === cropId);
  const meta = FARM_CROPS[cropId];
  if (!offer || !meta) return { ok: false, msg: 'Giống hạt không có trong phiên Sạp Hạt!' };
  if (!offer.inStock) return { ok: false, msg: `${meta.name} tạm hết hàng ở phiên 5 phút này — chờ đợt restock sau!` };
  if (offer.qtyLeft <= 0) return { ok: false, msg: `Bạn đã mua hết lô ${meta.name} của phiên này!` };
  if (!sim.state.sandboxMode && sim.state.galleons < offer.unitCost) {
    return { ok: false, msg: `Cần ${offer.unitCost} Sickle để mua hạt ${meta.name}!` };
  }
  if (!sim.state.sandboxMode) {
    sim.state.galleons -= offer.unitCost;
    sim.state.finance.constructionSpent += offer.unitCost;
  }
  gg.seedStockPurchased[cropId] = (gg.seedStockPurchased[cropId] ?? 0) + 1;
  sim.addCropSeeds(cropId, 1);
  sim.audio.playCoinChime?.();
  const msg = `Mua thành công +1 hạt ${meta.name} từ Sạp Hạt 5 Phút (-${offer.unitCost} Sickle)!`;
  sim.onToast?.(msg, '🌱');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export interface RotatingGearOffer {
  kind: GardenGearKind;
  qtyTotal: number;
  qtyLeft: number;
  unitCost: number;
  inStock: boolean;
  owned: number;
}

export function getRotatingGearStock(sim: ParkSimulation, nowMs = gameNow()): {
  slotKey: number;
  remainingSec: number;
  offers: RotatingGearOffer[];
} {
  const gg = ensureGrowGardenState(sim);
  const { slotKey, remainingSec } = getStockWindowInfo(nowMs);
  const purchasedMap = gg.gearStockSlotKey === slotKey ? gg.gearStockPurchased : {};
  const level = sim.state.level ?? 1;

  const offers: RotatingGearOffer[] = GARDEN_GEAR_ORDER.map((kind, idx) => {
    const meta = GARDEN_GEAR_CATALOG[kind];
    const roll = hashFloat01(slotKey * 1597334677 + idx * 613 + 71);
    const unlocked = sim.state.sandboxMode || level >= meta.unlockLevel;
    const inStock = unlocked && (meta.stockChance >= 1.0 || roll <= meta.stockChance);
    const qtyTotal = inStock ? meta.stockQty : 0;
    const bought = purchasedMap[kind] ?? 0;
    return {
      kind,
      qtyTotal,
      qtyLeft: Math.max(0, qtyTotal - bought),
      unitCost: meta.costSickle,
      inStock,
      owned: gg.gearInventory[kind] ?? 0,
    };
  });

  return { slotKey, remainingSec, offers };
}

export function buyFromRotatingGearStock(
  sim: ParkSimulation,
  kind: GardenGearKind,
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Không thể mua dụng cụ khi đang thăm nhà bạn bè!' };
  const gg = ensureGrowGardenState(sim);
  const stock = getRotatingGearStock(sim, nowMs);
  if (gg.gearStockSlotKey !== stock.slotKey) {
    gg.gearStockSlotKey = stock.slotKey;
    gg.gearStockPurchased = {};
  }
  const offer = stock.offers.find((o) => o.kind === kind);
  const meta = GARDEN_GEAR_CATALOG[kind];
  if (!offer || !meta) return { ok: false, msg: 'Dụng cụ không hợp lệ!' };
  if (!offer.inStock) return { ok: false, msg: `${meta.nameVi} chưa về kho ở đợt 5 phút này!` };
  if (offer.qtyLeft <= 0) return { ok: false, msg: `Đã mua hết ${meta.nameVi} trong đợt này!` };
  if (!sim.state.sandboxMode && sim.state.galleons < offer.unitCost) {
    return { ok: false, msg: `Cần ${offer.unitCost} Sickle để mua ${meta.nameVi}!` };
  }
  if (!sim.state.sandboxMode) {
    sim.state.galleons -= offer.unitCost;
    sim.state.finance.constructionSpent += offer.unitCost;
  }
  gg.gearStockPurchased[kind] = (gg.gearStockPurchased[kind] ?? 0) + 1;
  gg.gearInventory[kind] = Math.min(99, (gg.gearInventory[kind] ?? 0) + 1);
  sim.audio.playCoinChime?.();
  const msg = `Đã mua +1 ${meta.nameVi} (hiện có ${gg.gearInventory[kind]})!`;
  sim.onToast?.(msg, '⚡');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function placeGardenGear(
  sim: ParkSimulation,
  kind: PlacedGardenGear['kind'],
  gx: number,
  gy: number,
  nowMs = gameNow()
): { ok: boolean; msg: string; gear?: PlacedGardenGear } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Không thể đặt thiết bị trên vườn hàng xóm!' };
  const gg = ensureGrowGardenState(sim);
  const meta = GARDEN_GEAR_CATALOG[kind];
  if (!meta?.placeable) return { ok: false, msg: 'Dụng cụ này không đặt trực tiếp lên bản đồ!' };

  // Clean expired gear first
  gg.placedGear = gg.placedGear.filter((g) => g.expiresAt > nowMs && g.chargesLeft > 0);
  if (gg.placedGear.length >= MAX_PLACED_GARDEN_GEAR) {
    return { ok: false, msg: `Đã đạt tối đa ${MAX_PLACED_GARDEN_GEAR} thiết bị vườn hoạt động cùng lúc!` };
  }
  const owned = gg.gearInventory[kind] ?? 0;
  if (!sim.state.sandboxMode && owned < 1) {
    return { ok: false, msg: `Bạn chưa có ${meta.nameVi} — hãy mua tại Tiệm Dụng Cụ 5 Phút!` };
  }
  if (!sim.state.sandboxMode) {
    gg.gearInventory[kind] = Math.max(0, owned - 1);
  }
  const safeGx = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(gx)));
  const safeGy = Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(gy)));
  const gear: PlacedGardenGear = {
    id: `gear_${kind}_${safeGx}_${safeGy}_${nowMs.toString(36)}`,
    kind,
    gx: safeGx,
    gy: safeGy,
    placedAt: nowMs,
    expiresAt: nowMs + meta.durationMs,
    chargesLeft: meta.charges,
  };
  gg.placedGear.push(gear);
  sim.audio.playPlace();
  const msg = `Đã kích hoạt ${meta.nameVi} tại (${safeGx}, ${safeGy}) phủ vùng ${meta.radiusTiles * 2 + 1}×${meta.radiusTiles * 2 + 1}!`;
  sim.onToast?.(msg, '💧');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, gear };
}

/** Auto-place a gear right beside the player's first active farmland cluster for 1-tap convenience! */
export function quickDeployGardenGearNearPlots(
  sim: ParkSimulation,
  kind: PlacedGardenGear['kind'],
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  const plot = sim.state.buildings.find((b) => getCatalogItem(b.itemId)?.isFarmlandPlot);
  const gx = plot ? plot.gx : 18;
  const gy = plot ? plot.gy : 24;
  return placeGardenGear(sim, kind, gx, gy, nowMs);
}

export interface TileGearBuffSummary {
  hasSprinkler: boolean;
  speedMult: number;
  weightMult: number;
  variantBonus: number;
  lightningRod?: PlacedGardenGear;
  starCaller?: PlacedGardenGear;
}

export function getActiveGearBuffsAtTile(
  sim: ParkSimulation,
  gx: number,
  gy: number,
  nowMs = gameNow()
): TileGearBuffSummary {
  const gg = ensureGrowGardenState(sim);
  let hasSprinkler = false;
  let bestSpeed = 1.0;
  let weightMult = 1.0;
  let variantBonus = 0;
  let lightningRod: PlacedGardenGear | undefined;
  let starCaller: PlacedGardenGear | undefined;

  for (const g of gg.placedGear) {
    if (g.expiresAt <= nowMs || g.chargesLeft <= 0) continue;
    const meta = GARDEN_GEAR_CATALOG[g.kind];
    if (!meta) continue;
    const dist = Math.max(Math.abs(gx - g.gx), Math.abs(gy - g.gy));
    if (dist > meta.radiusTiles) continue;
    if (g.kind.startsWith('sprinkler_')) {
      hasSprinkler = true;
      bestSpeed = Math.min(bestSpeed, meta.speedBoostMult);
      weightMult = Math.max(weightMult, meta.weightBoostMult);
      variantBonus = Math.max(variantBonus, meta.variantChanceBonus);
    } else if (g.kind === 'lightning_rod') {
      lightningRod = g;
      weightMult *= 1.05;
    } else if (g.kind === 'star_caller') {
      starCaller = g;
      variantBonus += 0.05;
    }
  }

  return { hasSprinkler, speedMult: bestSpeed, weightMult, variantBonus, lightningRod, starCaller };
}

function isTileNearSeaOrLotusLake(sim: ParkSimulation, gx: number, gy: number): boolean {
  if (gx >= 70 || gy >= 69) return true;
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      const c = sim.grid[gy + dy]?.[gx + dx];
      if (c && (c.terrain === 'sea' || c.zoneId === 'ho_sen_ngoc' || c.zoneId === 'vinh_bien_cornish')) {
        return true;
      }
    }
  }
  return false;
}

function isTileNearApiary(sim: ParkSimulation, gx: number, gy: number): boolean {
  for (const b of sim.state.buildings) {
    if (b.itemId !== 'burrow_cider_apiary') continue;
    const dist = Math.hypot(b.gx - gx, b.gy - gy);
    if (dist <= APIARY_POLLINATION_RADIUS_TILES) return true;
  }
  return false;
}

/** Roll initial Grow a Garden genetics (weightKg, variant, starting mutations) right when a crop sprouts or regrows. */
export function initializePlotGrowGardenProfile(
  sim: ParkSimulation,
  b: PlacedBuilding,
  cropId: FarmCropId,
  nowMs = gameNow(),
  seedOverride?: number
): void {
  const gg = ensureGrowGardenState(sim);
  const buffs = getActiveGearBuffsAtTile(sim, b.gx, b.gy, nowMs);

  // Consume 1 elite genetic seed boost from Harvest Moon Seed Maker if available
  const hasEliteGene = (gg.eliteSeedGenetics[cropId] ?? 0) > 0;
  if (hasEliteGene) {
    gg.eliteSeedGenetics[cropId] = Math.max(0, (gg.eliteSeedGenetics[cropId] ?? 0) - 1);
  }
  b.cropGeneBoost = hasEliteGene;

  // Harvest Moon Sickle tier bonus (+5%..+30% giant weight shift)
  const sickleTier = Math.max(0, Math.min(6, Number(sim.state.harvestMoon?.toolTiers?.sickle ?? 0)));
  const sickleWeightMult = 1 + sickleTier * 0.05;

  const baseSeed =
    typeof seedOverride === 'number'
      ? seedOverride >>> 0
      : hashU32((nowMs & 0xffffffff) ^ (b.gx * 73856093) ^ (b.gy * 19349663) ^ ((b.cropBatchIndex ?? 0) * 83492791));

  // Right-skewed weight distribution (mostly 0.85x..1.45x, rare Giant 2.4x..3.4x, ultra-rare Titanic 3.5x..4.8x)
  const u1 = hashFloat01(baseSeed + 11);
  const u2 = hashFloat01(baseSeed + 23);
  const skew = u1 > 0.96 ? 2.6 + u2 * 1.8 : u1 > 0.84 ? 1.55 + u2 * 1.0 : 0.8 + u2 * 0.65;
  const baseKg = getCropBaseWeightKg(cropId);
  const geneMult = hasEliteGene ? 1.18 : 1.0;
  const mapSyn = computeBuildingMapSynergy(sim.state, b, cropId, nowMs);
  const alch = sim.state.valleyAlchemy;
  const elixirMutActive = Boolean(alch && alch.activeBuffs.mutationBoostEndsAt > nowMs);
  const squadHasHippogriff = isSquadActiveAndUnlocked(sim.state, 'hippogriff', 5, 'hippogriff_glade');
  const squadHasUnicorn = isSquadActiveAndUnlocked(sim.state, 'unicorn', 8, 'unicorn_glade');
  const obsLevel = Math.max(0, Math.min(10, Math.floor(sim.state.valleyWonders?.levels?.hogsmeade_observatory ?? 0)));
  const extraWeightMult =
    1 +
    mapSyn.trophyWeightBonus +
    (elixirMutActive ? 0.20 : 0) +
    (squadHasHippogriff ? 0.12 : 0) +
    obsLevel * 0.03;
  const rawKg = baseKg * skew * buffs.weightMult * sickleWeightMult * geneMult * extraWeightMult;
  b.cropWeightKg = Math.max(0.2, Math.round(rawKg * 100) / 100);

  // Channel 1 Variant Roll (exclusive: normal / silver / golden / rainbow)
  const vRoll = hashFloat01(baseSeed + 37);
  const extraVariantBonus =
    mapSyn.mutationBonusAdd * 0.5 +
    (elixirMutActive ? 0.18 : 0) +
    (squadHasUnicorn ? 0.12 : 0) +
    obsLevel * 0.02;
  const bonus = buffs.variantBonus + (hasEliteGene ? 0.12 : 0) + sickleTier * 0.015 + extraVariantBonus;
  let variant: CropGrowthVariant = 'normal';
  if (vRoll < Math.min(0.18, 0.012 + bonus * 0.22)) {
    variant = 'rainbow';
  } else if (vRoll < Math.min(0.42, 0.055 + bonus * 0.55)) {
    variant = 'golden';
  } else if (vRoll < Math.min(0.68, 0.16 + bonus * 0.9)) {
    variant = 'silver';
  }
  b.cropVariant = variant;

  // Channel 2 Initial Environmental Mutations
  let muts: CropEnvMutationId[] = [];
  if (buffs.hasSprinkler || b.cropWateredBoost) {
    muts = mergeCropEnvMutations(muts, 'wet');
  }
  if (isTileNearSeaOrLotusLake(sim, b.gx, b.gy) && hashFloat01(baseSeed + 53) < 0.42) {
    muts = mergeCropEnvMutations(muts, 'seamist');
  }
  if (isTileNearApiary(sim, b.gx, b.gy) && hashFloat01(baseSeed + 67) < 0.35) {
    muts = mergeCropEnvMutations(muts, 'pollinated');
  }
  b.cropMutations = muts;
  b.cropFavoriteLock = false;
}

/**
 * Periodic weather-driven mutation pass (runs smoothly every ~12s):
 * Rain -> Wet, Snow -> Chilled (Wet+Chilled -> Frozen!), Storm -> Shocked (guaranteed under Lightning Rod!),
 * Night/Fireflies -> Moonlit, Starfall -> Celestial (guaranteed under Star Caller!).
 */
export function tickGrowGardenWeatherMutations(sim: ParkSimulation, nowMs = gameNow(), force = false): number {
  if (sim.isVisitingNeighbor) return 0;
  const gg = ensureGrowGardenState(sim);
  if (!force && nowMs - gg.lastWeatherMutationTickAt < 12_000) return 0;
  gg.lastWeatherMutationTickAt = nowMs;

  // Prune expired gear
  gg.placedGear = gg.placedGear.filter((g) => g.expiresAt > nowMs && g.chargesLeft > 0);

  const weather = sim.getCurrentWeather(nowMs).kind;
  const tod = sim.getRealTimePeriod(new Date(nowMs));
  const isNightOrFireflies =
    tod === 'night' || sim.state.settings.weatherOverride === 'fireflies';
  const starfall = isStarfallEventActive(nowMs).active || sim.state.settings.weatherOverride === 'fireflies';

  const alch = sim.state.valleyAlchemy;
  const elixirMutAdd = alch && alch.activeBuffs.mutationBoostEndsAt > nowMs ? 0.35 : 0;
  const unicornMutAdd = isSquadActiveAndUnlocked(sim.state, 'unicorn', 8, 'unicorn_glade') ? 0.20 : 0;
  const obsMutAdd =
    Math.max(0, Math.min(10, Math.floor(sim.state.valleyWonders?.levels?.hogsmeade_observatory ?? 0))) * 0.03;

  let appliedCount = 0;
  for (const b of sim.state.buildings) {
    if (!b.cropId) continue;
    const item = getCatalogItem(b.itemId);
    if (!item?.isFarmlandPlot) continue;

    const buffs = getActiveGearBuffsAtTile(sim, b.gx, b.gy, nowMs);
    const tileMapSyn = computeBuildingMapSynergy(sim.state, b, b.cropId, nowMs);
    const mutRateMult = Math.min(2.2, 1 + elixirMutAdd + unicornMutAdd + obsMutAdd + tileMapSyn.mutationBonusAdd);
    let muts: CropEnvMutationId[] = Array.isArray(b.cropMutations) ? [...b.cropMutations] : [];
    const prevLen = muts.length;
    const prevFrozen = muts.includes('frozen');
    const rollBase = hashU32((Math.floor(nowMs / 10_000) ^ (b.gx * 313 + b.gy * 971)) >>> 0);

    if ((weather === 'rain' || buffs.hasSprinkler) && !muts.includes('wet') && !muts.includes('frozen')) {
      if (buffs.hasSprinkler || force || hashFloat01(rollBase + 1) < Math.min(0.85, 0.35 * mutRateMult)) {
        muts = mergeCropEnvMutations(muts, 'wet');
      }
    }
    if (weather === 'snow' && !muts.includes('chilled') && !muts.includes('frozen')) {
      if (force || hashFloat01(rollBase + 2) < Math.min(0.85, 0.35 * mutRateMult)) {
        muts = mergeCropEnvMutations(muts, 'chilled');
      }
    }
    if (weather === 'storm' && !muts.includes('shocked')) {
      if (buffs.lightningRod && buffs.lightningRod.chargesLeft > 0) {
        muts = mergeCropEnvMutations(muts, 'shocked');
        buffs.lightningRod.chargesLeft -= 1;
      } else if (force || hashFloat01(rollBase + 3) < Math.min(0.6, 0.14 * mutRateMult)) {
        muts = mergeCropEnvMutations(muts, 'shocked');
      }
    }
    if (isNightOrFireflies && !muts.includes('moonlit')) {
      if (force || hashFloat01(rollBase + 4) < Math.min(0.75, 0.22 * mutRateMult)) {
        muts = mergeCropEnvMutations(muts, 'moonlit');
      }
    }
    if (starfall && !muts.includes('celestial')) {
      if (buffs.starCaller && buffs.starCaller.chargesLeft > 0) {
        muts = mergeCropEnvMutations(muts, 'celestial');
        buffs.starCaller.chargesLeft -= 1;
      } else if (force || hashFloat01(rollBase + 5) < Math.min(0.65, 0.16 * mutRateMult)) {
        muts = mergeCropEnvMutations(muts, 'celestial');
      }
    }
    if (isTileNearSeaOrLotusLake(sim, b.gx, b.gy) && !muts.includes('seamist')) {
      if (hashFloat01(rollBase + 6) < Math.min(0.65, 0.15 * mutRateMult)) {
        muts = mergeCropEnvMutations(muts, 'seamist');
      }
    }

    if (muts.length !== prevLen || (!prevFrozen && muts.includes('frozen'))) {
      b.cropMutations = muts;
      appliedCount++;
    }
  }
  return appliedCount;
}

/**
 * Called right during plot harvest:
 * - Records max weight & creates a TrophyHarvestItem whenever the crop is Large/Giant/Titanic or mutated/variant.
 * - Returns whether a Multi-Harvest plant should regrow its next batch instead of clearing the plot!
 */
export function processGrowGardenOnHarvest(
  sim: ParkSimulation,
  b: PlacedBuilding,
  cropId: FarmCropId,
  nowMs = gameNow()
): {
  trophy: TrophyHarvestItem | null;
  regrewMultiHarvest: boolean;
  batchLabelVi?: string;
} {
  const gg = ensureGrowGardenState(sim);
  const meta = FARM_CROPS[cropId];
  const baseKg = getCropBaseWeightKg(cropId);
  const weightKg = b.cropWeightKg && b.cropWeightKg > 0 ? b.cropWeightKg : baseKg;
  const variant: CropGrowthVariant = b.cropVariant ?? 'normal';
  const mutations: CropEnvMutationId[] = Array.isArray(b.cropMutations) ? [...b.cropMutations] : [];
  const sizeRank = classifyCropSizeRank(weightKg, baseKg);

  const prevMax = gg.cropMaxWeightKg[cropId] ?? 0;
  if (weightKg > prevMax) {
    gg.cropMaxWeightKg[cropId] = weightKg;
  }

  let trophy: TrophyHarvestItem | null = null;
  const isSpecial = sizeRank !== 'normal' || variant !== 'normal' || mutations.length > 0;
  if (isSpecial) {
    const sellValue = computeTrophySellValue(cropId, weightKg, variant, mutations, sim.state.level);
    trophy = {
      id: `tr_${cropId}_${nowMs.toString(36)}_${(gg.totalMutationsHarvested + gg.totalGiantHarvests + 1).toString(36)}`,
      cropId,
      weightKg,
      sizeRank,
      variant,
      mutations,
      sellValue,
      harvestedAt: nowMs,
      locked: sizeRank === 'titanic' || variant === 'rainbow',
    };
    gg.trophyHarvests.unshift(trophy);
    // Keep Trophy Vault compact (<= 40 items) — auto-evict lowest unlocked item if full
    while (gg.trophyHarvests.length > MAX_TROPHY_HARVESTS) {
      let dropIdx = -1;
      let minVal = Infinity;
      for (let i = gg.trophyHarvests.length - 1; i >= 0; i--) {
        if (!gg.trophyHarvests[i].locked && gg.trophyHarvests[i].sellValue < minVal) {
          minVal = gg.trophyHarvests[i].sellValue;
          dropIdx = i;
        }
      }
      if (dropIdx >= 0) gg.trophyHarvests.splice(dropIdx, 1);
      else gg.trophyHarvests.pop();
    }
    if (mutations.length > 0 || variant !== 'normal') {
      gg.totalMutationsHarvested += 1;
      sim.recordQuestProgress('harvest_mutation', variant !== 'normal' ? variant : mutations[0], 1);
    }
    if (sizeRank === 'giant' || sizeRank === 'titanic') {
      gg.totalGiantHarvests += 1;
      sim.recordQuestProgress('harvest_giant', cropId, 1);
    }
  }

  // Multi-Harvest Regrowth check!
  if (meta?.multiHarvest) {
    const curBatch = Math.max(0, Math.floor(b.cropBatchIndex ?? 0));
    const nextBatch = curBatch + 1;
    if (nextBatch < meta.multiHarvest.maxBatches) {
      b.cropBatchIndex = nextBatch;
      const buffs = getActiveGearBuffsAtTile(sim, b.gx, b.gy, nowMs);
      const regrowMs = sim.state.sandboxMode
        ? 3000
        : Math.max(60_000, Math.round(meta.multiHarvest.regrowSec * buffs.speedMult * 1000));
      b.cropPlantedAt = nowMs;
      b.cropReadyAt = nowMs + regrowMs;
      b.cropWateredBoost = buffs.hasSprinkler;
      initializePlotGrowGardenProfile(sim, b, cropId, nowMs);
      return {
        trophy,
        regrewMultiHarvest: true,
        batchLabelVi: `Lứa ${nextBatch + 1}/${meta.multiHarvest.maxBatches}`,
      };
    }
  }

  // Reset Grow a Garden fields when plot clears
  b.cropVariant = undefined;
  b.cropMutations = undefined;
  b.cropWeightKg = undefined;
  b.cropBatchIndex = undefined;
  b.cropFavoriteLock = undefined;
  b.cropGeneBoost = undefined;
  return { trophy, regrewMultiHarvest: false };
}

export function toggleTrophyLock(sim: ParkSimulation, trophyId: string): { ok: boolean; locked: boolean; msg: string } {
  const gg = ensureGrowGardenState(sim);
  const item = gg.trophyHarvests.find((t) => t.id === trophyId);
  if (!item) return { ok: false, locked: false, msg: 'Không tìm thấy nông sản quý trong Tủ!' };
  item.locked = !item.locked;
  sim.saveToStorage();
  sim.onUiChange?.();
  return {
    ok: true,
    locked: item.locked,
    msg: item.locked ? 'Đã Khóa Yêu Thích — bảo vệ khỏi bán nhầm!' : 'Đã mở khóa vật phẩm!',
  };
}

export function togglePlotFavoriteLock(sim: ParkSimulation, plotUid: string): { ok: boolean; locked: boolean; msg: string } {
  const b = sim.state.buildings.find((x) => x.uid === plotUid);
  if (!b || !b.cropId) return { ok: false, locked: false, msg: 'Ô đất không có cây đang trồng!' };
  const gg = ensureGrowGardenState(sim);
  if (!b.cropFavoriteLock) {
    const haveLock = gg.gearInventory.favorite_lock ?? 0;
    if (!sim.state.sandboxMode && haveLock > 0) {
      gg.gearInventory.favorite_lock = haveLock - 1;
    }
  }
  b.cropFavoriteLock = !b.cropFavoriteLock;
  sim.saveToStorage();
  sim.onUiChange?.();
  return {
    ok: true,
    locked: Boolean(b.cropFavoriteLock),
    msg: b.cropFavoriteLock
      ? 'Đã Khóa Luống Yêu Thích — giữ cây chờ thêm Bão Sét / Mưa Sao Băng!'
      : 'Đã mở khóa luống — sẵn sàng thu hoạch!',
  };
}

export function sellTrophyHarvest(sim: ParkSimulation, trophyId: string): { ok: boolean; sickleEarned: number; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, sickleEarned: 0, msg: 'Không thể cân bán khi đang thăm bạn bè!' };
  const gg = ensureGrowGardenState(sim);
  const idx = gg.trophyHarvests.findIndex((t) => t.id === trophyId);
  if (idx < 0) return { ok: false, sickleEarned: 0, msg: 'Không tìm thấy vật phẩm trong Tủ Quý!' };
  const item = gg.trophyHarvests[idx];
  if (item.locked) return { ok: false, sickleEarned: 0, msg: 'Vật phẩm đang Khóa Yêu Thích — hãy mở khóa trước khi bán!' };

  gg.trophyHarvests.splice(idx, 1);
  const cappedByFormula = computeTrophySellValue(
    item.cropId,
    item.weightKg,
    item.variant,
    item.mutations,
    sim.state.level
  );
  const payout = Math.max(1, Math.min(MAX_TROPHY_SELL_VALUE, Math.round(item.sellValue), cappedByFormula));
  sim.state.galleons += payout;
  sim.state.finance.harvestRevenue += payout;
  gg.totalTrophySickleEarned += payout;
  sim.addXp(Math.min(120, Math.max(12, Math.round(payout * 0.18))));
  sim.recordQuestProgress('sell_farm_trade', item.cropId, 1);
  sim.audio.playCoinChime?.();
  sim.onRewardFly?.('galleons', payout);

  const meta = FARM_CROPS[item.cropId];
  const msg = `Quầy Cân thu mua ${meta.name} (${item.weightKg.toFixed(2)} kg · ${CROP_VARIANT_META[item.variant].labelVi}): +${payout.toLocaleString('vi-VN')} Sickle!`;
  sim.onToast?.(msg, '🪙');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, sickleEarned: payout, msg };
}

export function sellAllUnlockedTrophies(sim: ParkSimulation): { ok: boolean; count: number; sickleEarned: number; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, count: 0, sickleEarned: 0, msg: 'Không thể bán khi đang thăm bạn bè!' };
  const gg = ensureGrowGardenState(sim);
  const kept: TrophyHarvestItem[] = [];
  let count = 0;
  let total = 0;
  for (const t of gg.trophyHarvests) {
    if (t.locked) {
      kept.push(t);
    } else {
      count++;
      const cappedByFormula = computeTrophySellValue(
        t.cropId,
        t.weightKg,
        t.variant,
        t.mutations,
        sim.state.level
      );
      total += Math.max(1, Math.min(MAX_TROPHY_SELL_VALUE, Math.round(t.sellValue), cappedByFormula));
    }
  }
  if (count === 0) return { ok: false, count: 0, sickleEarned: 0, msg: 'Không có nông sản quý nào đang mở khóa để bán!' };
  gg.trophyHarvests = kept;
  sim.state.galleons += total;
  sim.state.finance.harvestRevenue += total;
  gg.totalTrophySickleEarned += total;
  sim.addXp(Math.min(350, count * 18));
  sim.recordQuestProgress('sell_farm_trade', undefined, count);
  sim.audio.playCoinChime?.();
  sim.onRewardFly?.('galleons', total);
  const msg = `Quầy Cân đã chốt bán ${count} nông sản quý: +${total.toLocaleString('vi-VN')} Sickle!`;
  sim.onToast?.(msg, '🪙');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, count, sickleEarned: total, msg };
}

export function movePlantWithTrowel(
  sim: ParkSimulation,
  fromUid: string,
  toUid: string
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) return { ok: false, msg: 'Không thể di dời cây trên vườn bạn bè!' };
  const fromB = sim.state.buildings.find((b) => b.uid === fromUid);
  const toB = sim.state.buildings.find((b) => b.uid === toUid);
  if (!fromB || !toB || fromUid === toUid) return { ok: false, msg: 'Hãy chọn 2 thửa ruộng khác nhau!' };
  if (!fromB.cropId) return { ok: false, msg: 'Thửa đất nguồn không có cây để di dời!' };
  if (toB.cropId) return { ok: false, msg: 'Thửa đất đích phải đang trống!' };
  const gg = ensureGrowGardenState(sim);
  const haveTrowel = gg.gearInventory.harvest_trowel ?? 0;
  if (!sim.state.sandboxMode && haveTrowel < 1) {
    return { ok: false, msg: 'Cần 1 Xẻng Di Dời Cây (mua tại Tiệm Dụng Cụ 5 Phút)!' };
  }
  if (!sim.state.sandboxMode) {
    gg.gearInventory.harvest_trowel = Math.max(0, haveTrowel - 1);
  }
  toB.cropId = fromB.cropId;
  toB.cropPlantedAt = fromB.cropPlantedAt;
  toB.cropReadyAt = fromB.cropReadyAt;
  toB.cropWateredBoost = fromB.cropWateredBoost;
  toB.cropRotatedBonus = fromB.cropRotatedBonus;
  toB.cropVariant = fromB.cropVariant;
  toB.cropMutations = fromB.cropMutations ? [...fromB.cropMutations] : undefined;
  toB.cropWeightKg = fromB.cropWeightKg;
  toB.cropBatchIndex = fromB.cropBatchIndex;
  toB.cropFavoriteLock = fromB.cropFavoriteLock;
  toB.cropGeneBoost = fromB.cropGeneBoost;

  fromB.cropId = null;
  fromB.cropPlantedAt = undefined;
  fromB.cropReadyAt = undefined;
  fromB.cropVariant = undefined;
  fromB.cropMutations = undefined;
  fromB.cropWeightKg = undefined;
  fromB.cropBatchIndex = undefined;
  fromB.cropFavoriteLock = undefined;
  fromB.cropGeneBoost = undefined;

  sim.audio.playPlace();
  const msg = `Đã dùng Xẻng dời nguyên vẹn cây ${FARM_CROPS[toB.cropId].name} (giữ nguyên toàn bộ đột biến & cân nặng)!`;
  sim.onToast?.(msg, '🌱');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}
