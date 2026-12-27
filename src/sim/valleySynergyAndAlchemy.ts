import { gameNow } from './gameClock';
import { FARM_GOODS, getFarmItemMeta } from '../data/catalog';
import type {
  FarmGoodId,
  GameState,
  RoyalElixirKind,
  ValleyAlchemyAndSquadState,
  ValleySquadMemberId,
} from '../types/game';
import {
  CROP_VARIANT_META,
  ensureGrowGardenState,
  GARDEN_GEAR_CATALOG,
  type GardenGearKind,
} from './growGardenEngine';
import { ensureHarvestMoonState, MINE_ORE_META, type MineOreId } from './harvestMoonEngine';
import { getVietnamCalendarKey } from './neighborSocial';
import { ensureRiverFishingState, RIVER_FISH_BY_ID, type RiverFishSpeciesId } from './riverFishingEngine';
import type { ParkSimulation } from './simulation';

export const MAX_ACTIVE_VALLEY_SQUAD = 3;
export const ROYAL_ELIXIR_DURATION_MS = 30 * 60_000; // 30 phút buff chủ động

export interface ValleySquadMemberDef {
  id: ValleySquadMemberId;
  nameVi: string;
  roleVi: string;
  perkSummaryVi: string;
  iconKey: string;
  unlockRequirementVi: string;
  /** Yêu cầu sở hữu habitat/thú trong Vali hoặc cấp tối thiểu để mở khóa */
  requiredHabitatId?: string;
  minLevel: number;
  modifiers: {
    cropTimeMult?: number;      // vd 0.88 = -12% giờ chín
    pastureTimeMult?: number;   // vd 0.85 = -15% giờ đồng cỏ
    buildTimeMult?: number;     // vd 0.85 = -15% giờ xây
    mutationBonusAdd?: number;  // vd +0.20 (+20% tỉ lệ đột biến)
    trophyWeightBonus?: number; // vd +0.12 (+12% cân nặng quả khổng lồ)
    orderSickleMult?: number;   // vd 1.20 (+20% Sickle Đơn Cú & Tàu Hỏa)
    worldSpawnSickleMult?: number; // vd 1.20 (+20% Sickle sự kiện thế giới)
  };
}

export const VALLEY_SQUAD_MEMBERS: readonly ValleySquadMemberDef[] = [
  {
    id: 'niffler',
    nameVi: 'Niffler Đào Kho Báu',
    roleVi: 'Thợ Săn Kho Báu',
    perkSummaryVi: '+20% Sickle từ Sự Kiện Thế Giới & nhặt rương rơi trên bản đồ',
    iconKey: 'beast_niffler',
    unlockRequirementVi: 'Mở sẵn từ Cấp 1 (hoặc có Hang Niffler)',
    minLevel: 1,
    modifiers: { worldSpawnSickleMult: 1.20 },
  },
  {
    id: 'hedwig',
    nameVi: 'Cú Tuyết Hedwig',
    roleVi: 'Sứ Giả Thương Vụ',
    perkSummaryVi: '+20% Sickle khi giao Đơn Hàng Cú & Tàu Hỏa Hogwarts',
    iconKey: 'ui_icon_owl_orders',
    unlockRequirementVi: 'Mở từ Cấp 2',
    minLevel: 2,
    modifiers: { orderSickleMult: 1.20 },
  },
  {
    id: 'prof_sprout',
    nameVi: 'Giáo sư Pomona Sprout',
    roleVi: 'Bậc Thầy Thảo Dược',
    perkSummaryVi: 'Giảm −12% thời gian chín mọi luống cây trồng & hoa cảnh',
    iconKey: 'res_herb',
    unlockRequirementVi: 'Mở từ Cấp 3',
    minLevel: 3,
    modifiers: { cropTimeMult: 0.88 },
  },
  {
    id: 'hippogriff',
    nameVi: 'Bằng Mã Buckbeak',
    roleVi: 'Hộ Vệ Đồng Cỏ',
    perkSummaryVi: 'Giảm −15% giờ Đồng Cỏ Thú & +12% cân nặng Quả Khổng Lồ',
    iconKey: 'beast_hippogriff',
    unlockRequirementVi: 'Mở từ Cấp 5 hoặc có Trảng Bằng Mã',
    requiredHabitatId: 'hippogriff_glade',
    minLevel: 5,
    modifiers: { pastureTimeMult: 0.85, trophyWeightBonus: 0.12 },
  },
  {
    id: 'weasley_twins',
    nameVi: 'Fred & George Weasley',
    roleVi: 'Bậc Thầy Quà Bất Ngờ',
    perkSummaryVi: '+15% Sickle Sự Kiện Thế Giới + mở Rương Khảo Thí hàng ngày',
    iconKey: 'm3_icon_star',
    unlockRequirementVi: 'Mở từ Cấp 6',
    minLevel: 6,
    modifiers: { worldSpawnSickleMult: 1.15 },
  },
  {
    id: 'unicorn',
    nameVi: 'Kỳ Lân Rừng Cấm',
    roleVi: 'Linh Thú Đột Biến',
    perkSummaryVi: '+20% cơ hội kích hoạt Đột Biến Thời Tiết',
    iconKey: 'beast_unicorn',
    unlockRequirementVi: 'Mở từ Cấp 8 hoặc có Trảng Kỳ Lân',
    requiredHabitatId: 'unicorn_glade',
    minLevel: 8,
    modifiers: { mutationBonusAdd: 0.20 },
  },
  {
    id: 'fawkes',
    nameVi: 'Phượng Hoàng Fawkes',
    roleVi: 'Ngọn Lửa Tái Sinh',
    perkSummaryVi: 'Giảm −15% thời gian xây dựng công trình toàn thung lũng',
    iconKey: 'beast_phoenix',
    unlockRequirementVi: 'Mở từ Cấp 10 hoặc có Đài Phượng Hoàng',
    requiredHabitatId: 'phoenix_roost',
    minLevel: 10,
    modifiers: { buildTimeMult: 0.85 },
  },
] as const;

const SQUAD_BY_ID: Readonly<Record<ValleySquadMemberId, ValleySquadMemberDef>> = Object.fromEntries(
  VALLEY_SQUAD_MEMBERS.map((m) => [m.id, m])
) as Record<ValleySquadMemberId, ValleySquadMemberDef>;

export interface RoyalElixirRecipeDef {
  id: RoyalElixirKind;
  nameVi: string;
  effectVi: string;
  iconKey: string;
  oreId: MineOreId;
  oreQty: number;
  goodId?: FarmGoodId;
  goodQty: number;
  sickleCost: number;
  durationSec: number;
}

export const ROYAL_ELIXIR_RECIPES: readonly RoyalElixirRecipeDef[] = [
  {
    id: 'celestial_mutation_brew',
    nameVi: 'Tinh Chất Đột Biến Tinh Tú',
    effectVi: '+35% tỉ lệ đột biến thời tiết & +20% cân nặng Quả Khổng Lồ trong 30 phút',
    iconKey: 'ui_icon_herb_elixir',
    oreId: 'copper_ore',
    oreQty: 3,
    goodId: 'blossom_honey_jar',
    goodQty: 1,
    sickleCost: 225,
    durationSec: 1800,
  },
  {
    id: 'fiendfyre_oven_draft',
    nameVi: 'Hỏa Diệm Lò Bánh Hoàng Gia',
    effectVi: 'Rút −25% thời gian chế biến ở mọi Xưởng trong 30 phút',
    iconKey: 'ui_icon_pie_ready',
    oreId: 'silver_ore',
    oreQty: 3,
    goodId: 'cinnamon_apple_pie',
    goodQty: 1,
    sickleCost: 300,
    durationSec: 1800,
  },
  {
    id: 'express_golden_tonic',
    nameVi: 'Tửu Chuyến Tàu Hoàng Kim',
    effectVi: '+40% Sickle từ Đơn Hàng Cú & Tàu Hỏa Hogwarts trong 30 phút',
    iconKey: 'm3_icon_star',
    oreId: 'gold_ore',
    oreQty: 2,
    goodId: 'frothy_butterbeer',
    goodQty: 1,
    sickleCost: 425,
    durationSec: 1800,
  },
  {
    id: 'molly_exam_blessing',
    nameVi: 'Phúc Lành Tiếp Tế Khảo Thí',
    effectVi: 'Lập tức tạo +2 Bánh Táo Quế, +2 Bình Sương Mai & +1 Bùa Phượng Hoàng cho Mini-game!',
    iconKey: 'beast_phoenix',
    oreId: 'sea_crystal',
    oreQty: 1,
    goodId: 'pumpkin_pie',
    goodQty: 1,
    sickleCost: 450,
    durationSec: 0,
  },
] as const;

export interface OreGearForgeRecipe {
  gearKind: Extract<
    GardenGearKind,
    'sprinkler_basic' | 'sprinkler_silver' | 'sprinkler_master' | 'lightning_rod' | 'star_caller'
  >;
  oreId: MineOreId;
  oreQty: number;
  sickleCost: number;
}

export const ORE_TO_GARDEN_GEAR_RECIPES: readonly OreGearForgeRecipe[] = [
  { gearKind: 'sprinkler_basic', oreId: 'copper_ore', oreQty: 4, sickleCost: 175 },
  { gearKind: 'sprinkler_silver', oreId: 'silver_ore', oreQty: 4, sickleCost: 400 },
  { gearKind: 'lightning_rod', oreId: 'gold_ore', oreQty: 4, sickleCost: 600 },
  { gearKind: 'star_caller', oreId: 'mithril_ore', oreQty: 4, sickleCost: 900 },
  { gearKind: 'sprinkler_master', oreId: 'sea_crystal', oreQty: 3, sickleCost: 1_100 },
] as const;

export function createInitialValleyAlchemyState(): ValleyAlchemyAndSquadState {
  return {
    activeBuffs: {
      mutationBoostEndsAt: 0,
      workshopSpeedEndsAt: 0,
      commerceBonusEndsAt: 0,
    },
    activeSquadIds: ['niffler'],
    royalOrdersCompleted: 0,
    gearsForgedFromOre: 0,
    elixirsBrewed: 0,
    fredGeorgeChestDayKey: '',
  };
}

export function sanitizeValleyAlchemyState(
  raw: Partial<ValleyAlchemyAndSquadState> | undefined | null
): ValleyAlchemyAndSquadState {
  const base = createInitialValleyAlchemyState();
  if (!raw || typeof raw !== 'object') return base;
  const rawBuffs = raw.activeBuffs && typeof raw.activeBuffs === 'object' ? raw.activeBuffs : base.activeBuffs;
  const safeTs = (v: unknown) =>
    typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.round(v) : 0;

  const squadRaw = Array.isArray(raw.activeSquadIds) ? raw.activeSquadIds : base.activeSquadIds;
  const cleanSquad: ValleySquadMemberId[] = [];
  for (const id of squadRaw) {
    if (typeof id === 'string' && id in SQUAD_BY_ID && !cleanSquad.includes(id as ValleySquadMemberId)) {
      cleanSquad.push(id as ValleySquadMemberId);
      if (cleanSquad.length >= MAX_ACTIVE_VALLEY_SQUAD) break;
    }
  }

  return {
    activeBuffs: {
      mutationBoostEndsAt: safeTs(rawBuffs.mutationBoostEndsAt),
      workshopSpeedEndsAt: safeTs(rawBuffs.workshopSpeedEndsAt),
      commerceBonusEndsAt: safeTs(rawBuffs.commerceBonusEndsAt),
    },
    activeSquadIds: cleanSquad,
    royalOrdersCompleted: Math.max(0, Math.min(999_999, Math.floor(Number(raw.royalOrdersCompleted) || 0))),
    gearsForgedFromOre: Math.max(0, Math.min(999_999, Math.floor(Number(raw.gearsForgedFromOre) || 0))),
    elixirsBrewed: Math.max(0, Math.min(999_999, Math.floor(Number(raw.elixirsBrewed) || 0))),
    fredGeorgeChestDayKey:
      typeof raw.fredGeorgeChestDayKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.fredGeorgeChestDayKey)
        ? raw.fredGeorgeChestDayKey
        : '',
  };
}

export function ensureValleyAlchemyState(
  stateOrSim: ParkSimulation | GameState
): ValleyAlchemyAndSquadState {
  const st = 'state' in stateOrSim ? stateOrSim.state : stateOrSim;
  if (!st.valleyAlchemy || typeof st.valleyAlchemy !== 'object') {
    st.valleyAlchemy = createInitialValleyAlchemyState();
  }
  return st.valleyAlchemy;
}

export function isSquadMemberUnlocked(state: GameState, memberId: ValleySquadMemberId): boolean {
  const def = SQUAD_BY_ID[memberId];
  if (!def) return false;
  if (state.sandboxMode) return true;
  if ((state.level ?? 1) >= def.minLevel) return true;
  if (def.requiredHabitatId) {
    if (state.buildings.some((b) => b.itemId === def.requiredHabitatId)) return true;
    const morphs = state.suitcase?.discoveredMorphs ?? [];
    if (morphs.some((m) => m.startsWith(`${def.requiredHabitatId}:`))) return true;
  }
  return false;
}

export interface AggregatedValleyBuffs {
  cropTimeMult: number;
  pastureTimeMult: number;
  workshopTimeMult: number;
  buildTimeMult: number;
  mutationBonusAdd: number;
  trophyWeightBonus: number;
  orderSickleMult: number;
  worldSpawnSickleMult: number;
  activeElixirCount: number;
}

export function getActiveValleyBuffsAndSquad(
  state: GameState,
  nowMs = gameNow()
): AggregatedValleyBuffs {
  const alch = state.valleyAlchemy;
  let cropTimeMult = 1.0;
  let pastureTimeMult = 1.0;
  let workshopTimeMult = 1.0;
  let buildTimeMult = 1.0;
  let mutationBonusAdd = 0;
  let trophyWeightBonus = 0;
  let orderSickleMult = 1.0;
  let worldSpawnSickleMult = 1.0;
  let activeElixirCount = 0;

  if (alch) {
    if (alch.activeBuffs.mutationBoostEndsAt > nowMs) {
      mutationBonusAdd += 0.35;
      trophyWeightBonus += 0.20;
      activeElixirCount += 1;
    }
    if (alch.activeBuffs.workshopSpeedEndsAt > nowMs) {
      workshopTimeMult *= 0.75;
      activeElixirCount += 1;
    }
    if (alch.activeBuffs.commerceBonusEndsAt > nowMs) {
      orderSickleMult *= 1.40;
      activeElixirCount += 1;
    }

    for (const id of alch.activeSquadIds) {
      const def = SQUAD_BY_ID[id];
      if (!def || !isSquadMemberUnlocked(state, id)) continue;
      if (def.modifiers.cropTimeMult) cropTimeMult *= def.modifiers.cropTimeMult;
      if (def.modifiers.pastureTimeMult) pastureTimeMult *= def.modifiers.pastureTimeMult;
      if (def.modifiers.buildTimeMult) buildTimeMult *= def.modifiers.buildTimeMult;
      if (def.modifiers.mutationBonusAdd) mutationBonusAdd += def.modifiers.mutationBonusAdd;
      if (def.modifiers.trophyWeightBonus) trophyWeightBonus += def.modifiers.trophyWeightBonus;
      if (def.modifiers.orderSickleMult) orderSickleMult *= def.modifiers.orderSickleMult;
      if (def.modifiers.worldSpawnSickleMult) worldSpawnSickleMult *= def.modifiers.worldSpawnSickleMult;
    }
  }

  return {
    cropTimeMult: Math.max(0.55, cropTimeMult),
    pastureTimeMult: Math.max(0.55, pastureTimeMult),
    workshopTimeMult: Math.max(0.55, workshopTimeMult),
    buildTimeMult: Math.max(0.55, buildTimeMult),
    mutationBonusAdd: Math.min(0.85, mutationBonusAdd),
    trophyWeightBonus: Math.min(0.65, trophyWeightBonus),
    orderSickleMult: Math.min(2.2, orderSickleMult),
    worldSpawnSickleMult: Math.min(2.0, worldSpawnSickleMult),
    activeElixirCount,
  };
}

export function toggleValleySquadMember(
  sim: ParkSimulation,
  memberId: ValleySquadMemberId
): { ok: boolean; active: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, active: false, msg: 'Hãy về Trang Trại Hang Sóc để xếp Đội Hình Thung Lũng!' };
  }
  const def = SQUAD_BY_ID[memberId];
  if (!def) return { ok: false, active: false, msg: 'Thành viên đồng hành không hợp lệ!' };
  if (!isSquadMemberUnlocked(sim.state, memberId)) {
    return { ok: false, active: false, msg: `Cần ${def.unlockRequirementVi} để chiêu mộ ${def.nameVi}!` };
  }

  const alch = ensureValleyAlchemyState(sim);
  const idx = alch.activeSquadIds.indexOf(memberId);
  if (idx !== -1) {
    alch.activeSquadIds.splice(idx, 1);
    sim.audio.playClick();
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, active: false, msg: `Đã rút ${def.nameVi} khỏi Đội Hình Thung Lũng.` };
  }
  if (alch.activeSquadIds.length >= MAX_ACTIVE_VALLEY_SQUAD) {
    return {
      ok: false,
      active: false,
      msg: `Đội Hình Thung Lũng tối đa ${MAX_ACTIVE_VALLEY_SQUAD} thành viên — hãy tháo bớt 1 người trước!`,
    };
  }
  alch.activeSquadIds.push(memberId);
  sim.audio.playSpell();
  sim.saveToStorage();
  sim.onUiChange?.();
  return {
    ok: true,
    active: true,
    msg: `✨ Đã xếp ${def.nameVi} vào Đội Hình (${def.perkSummaryVi})!`,
  };
}

export function brewRoyalElixir(
  sim: ParkSimulation,
  elixirId: RoyalElixirKind,
  nowMs = gameNow()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để pha chế tại Lò Bếp Hoàng Gia!' };
  }
  const def = ROYAL_ELIXIR_RECIPES.find((r) => r.id === elixirId);
  if (!def) return { ok: false, msg: 'Công thức Hoàng Gia không hợp lệ!' };

  const hm = ensureHarvestMoonState(sim.state);
  const haveOre = Math.max(0, Math.floor(hm.ores[def.oreId] ?? 0));
  const haveGood = def.goodId ? sim.getFarmItemCount(def.goodId) : 0;

  if (!sim.state.sandboxMode) {
    if (elixirId === 'molly_exam_blessing') {
      // Consumes 1 pumpkin_pie and adds 2 cinnamon_apple_pie (net +1 barn slot needed)
      const netBarnNeed = def.goodId ? 2 - def.goodQty : 2;
      if (sim.getBarnTotalUsed() + Math.max(0, netBarnNeed) > sim.getEffectiveBarnCapacity()) {
        return {
          ok: false,
          msg: 'Kho Đỏ đang đầy — hãy giải phóng ít nhất 1 chỗ trống trước khi pha Phúc Lành Tiếp Tế!',
        };
      }
    }
    if (sim.state.galleons < def.sickleCost) {
      return {
        ok: false,
        msg: `Cần ${def.sickleCost.toLocaleString('vi-VN')} Sickle để pha ${def.nameVi}!`,
      };
    }
    if (haveOre < def.oreQty) {
      return {
        ok: false,
        msg: `Thiếu ${def.oreQty - haveOre} ${MINE_ORE_META[def.oreId].nameVi} từ Hầm Mỏ!`,
      };
    }
    if (def.goodId && haveGood < def.goodQty) {
      const gm = FARM_GOODS[def.goodId];
      return {
        ok: false,
        msg: `Thiếu ${def.goodQty - haveGood} ${gm.name} trong Kho Đỏ!`,
      };
    }
    sim.state.galleons -= def.sickleCost;
    hm.ores[def.oreId] = Math.max(0, haveOre - def.oreQty);
    if (def.goodId) {
      sim.consumeFarmItemFromBarn(def.goodId, def.goodQty);
    }
  }

  const alch = ensureValleyAlchemyState(sim);
  alch.elixirsBrewed += 1;

  if (elixirId === 'celestial_mutation_brew') {
    const start = Math.max(nowMs, alch.activeBuffs.mutationBoostEndsAt);
    alch.activeBuffs.mutationBoostEndsAt = start + ROYAL_ELIXIR_DURATION_MS;
  } else if (elixirId === 'fiendfyre_oven_draft') {
    const start = Math.max(nowMs, alch.activeBuffs.workshopSpeedEndsAt);
    alch.activeBuffs.workshopSpeedEndsAt = start + ROYAL_ELIXIR_DURATION_MS;
  } else if (elixirId === 'express_golden_tonic') {
    const start = Math.max(nowMs, alch.activeBuffs.commerceBonusEndsAt);
    alch.activeBuffs.commerceBonusEndsAt = start + ROYAL_ELIXIR_DURATION_MS;
  } else if (elixirId === 'molly_exam_blessing') {
    sim.addFarmItemToBarn('cinnamon_apple_pie', 2);
    const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
    sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + 2));
    sim.grantPhoenixTalisman(1);
  }

  sim.addXp(35);
  sim.audio.playSpell();
  const msg = `🧪 Đã pha thành công ${def.nameVi}: ${def.effectVi}!`;
  sim.onToast?.(msg, '🧪');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function forgeGardenGearFromOre(
  sim: ParkSimulation,
  gearKind: OreGearForgeRecipe['gearKind']
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để rèn Dụng Cụ Vườn!' };
  }
  const recipe = ORE_TO_GARDEN_GEAR_RECIPES.find((r) => r.gearKind === gearKind);
  if (!recipe) return { ok: false, msg: 'Công thức rèn Dụng Cụ Vườn không hợp lệ!' };
  const gearMeta = GARDEN_GEAR_CATALOG[gearKind];
  const hm = ensureHarvestMoonState(sim.state);
  const haveOre = Math.max(0, Math.floor(hm.ores[recipe.oreId] ?? 0));

  if (!sim.state.sandboxMode) {
    if (sim.state.galleons < recipe.sickleCost) {
      return {
        ok: false,
        msg: `Cần ${recipe.sickleCost.toLocaleString('vi-VN')} Sickle để rèn ${gearMeta.nameVi}!`,
      };
    }
    if (haveOre < recipe.oreQty) {
      return {
        ok: false,
        msg: `Thiếu ${recipe.oreQty - haveOre} ${MINE_ORE_META[recipe.oreId].nameVi} từ Hầm Mỏ!`,
      };
    }
    sim.state.galleons -= recipe.sickleCost;
    hm.ores[recipe.oreId] = Math.max(0, haveOre - recipe.oreQty);
  }

  const gg = ensureGrowGardenState(sim.state);
  gg.gearInventory[gearKind] = Math.min(99, Math.max(0, Math.floor(gg.gearInventory[gearKind] ?? 0)) + 1);
  const alch = ensureValleyAlchemyState(sim);
  alch.gearsForgedFromOre += 1;

  sim.addXp(30);
  sim.audio.playLevelUp();
  const msg = `🔨 Đã rèn 1 ${gearMeta.nameVi} từ quặng Hầm Mỏ vào Kho Dụng Cụ Vườn!`;
  sim.onToast?.(msg, '🔨');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export interface RoyalVipOrderOutcome {
  ok: boolean;
  msg: string;
  rewardSickle: number;
  rewardStars: number;
  rewardSand: number;
}

/**
 * Đơn Hoàng Gia VIP: Giao 1 Quả Khổng Lồ Đột Biến trong Tủ Grow a Garden
 * để đổi lấy gói Sickle lớn (8.000–35.000 S) + Sao Phép Thuật + Cát Xoay + điểm BXH Nông Trại!
 */
export function fulfillRoyalTrophyOrder(
  sim: ParkSimulation,
  trophyId: string
): RoyalVipOrderOutcome {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để giao Đơn Hoàng Gia!',
      rewardSickle: 0,
      rewardStars: 0,
      rewardSand: 0,
    };
  }
  const gg = ensureGrowGardenState(sim.state);
  const idx = gg.trophyHarvests.findIndex((t) => t.id === trophyId);
  if (idx === -1) {
    return {
      ok: false,
      msg: 'Không tìm thấy Quả Khổng Lồ này trong Tủ Trưng Bày!',
      rewardSickle: 0,
      rewardStars: 0,
      rewardSand: 0,
    };
  }
  const trophy = gg.trophyHarvests[idx];
  if (trophy.locked) {
    return {
      ok: false,
      msg: 'Quả này đang được Khóa Yêu Thích — hãy mở khóa trước khi giao Đơn Hoàng Gia!',
      rewardSickle: 0,
      rewardStars: 0,
      rewardSand: 0,
    };
  }

  gg.trophyHarvests.splice(idx, 1);
  const variantMult = CROP_VARIANT_META[trophy.variant]?.mult ?? 1;
  const mutBonus = trophy.mutations.length * 2_500;
  const baseSickle = Math.max(
    8_000,
    Math.min(35_000, Math.round((trophy.sellValue * 2.2 + variantMult * 1_500 + mutBonus) / 100) * 100)
  );
  const squadMult = getActiveValleyBuffsAndSquad(sim.state).orderSickleMult;
  const rewardSickle = Math.min(48_000, Math.round((baseSickle * squadMult) / 100) * 100);
  const rewardStars = trophy.variant === 'rainbow' || trophy.mutations.length >= 2 ? 4 : 2;
  const rewardSand = 2;

  sim.state.galleons += rewardSickle;
  sim.state.finance.shopRevenue += rewardSickle;
  if (sim.state.match3) {
    sim.state.match3.stars += rewardStars;
    sim.state.match3.totalStarsEarned += rewardStars;
  }
  sim.state.timeSand = Math.min(999, Math.max(0, Math.floor(sim.state.timeSand ?? 0)) + rewardSand);
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({
      sickle: rewardSickle,
      stars: rewardStars,
      sand: rewardSand,
    });
  }

  const alch = ensureValleyAlchemyState(sim);
  alch.royalOrdersCompleted += 1;

  sim.addXp(65);
  sim.addHarvestFeastPoints(30);
  sim.recordFarmScoreAction('owl_order', {
    pointsOverride: 55,
    labelOverrideVi: `Đơn Hoàng Gia (${getFarmItemMeta(trophy.cropId).name})`,
  });

  sim.audio.playLevelUp();
  sim.onRewardFly?.('galleons', rewardSickle);
  sim.onRewardFly?.('stars', rewardStars);
  const cropName = getFarmItemMeta(trophy.cropId).name;
  const msg = `👑 Giao Đơn Hoàng Gia (${cropName} ${trophy.weightKg.toFixed(1)}kg): +${rewardSickle.toLocaleString('vi-VN')} Sickle · +${rewardStars} Sao · +${rewardSand} Cát Xoay!`;
  sim.onToast?.(msg, '👑');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, rewardSickle, rewardStars, rewardSand };
}

/**
 * Đơn Hoàng Gia Hải Sản: Trình cá Hiếm / Sử Thi / Huyền Thoại đã từng câu được trong Tuyển Tập
 * (yêu cầu đã câu ít nhất 2 con loài đó) để đổi gói Sickle + Sao + Cát Xoay!
 */
export function fulfillRoyalRareFishOrder(
  sim: ParkSimulation,
  speciesId: RiverFishSpeciesId
): RoyalVipOrderOutcome {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để giao Đơn Hoàng Gia Hải Sản!',
      rewardSickle: 0,
      rewardStars: 0,
      rewardSand: 0,
    };
  }
  const sp = RIVER_FISH_BY_ID[speciesId];
  if (!sp || (sp.rarity !== 'rare' && sp.rarity !== 'epic' && sp.rarity !== 'legendary')) {
    return {
      ok: false,
      msg: 'Chỉ loài thủy sản Quý Hiếm, Sử Thi hoặc Huyền Thoại mới đủ chuẩn Đơn Hoàng Gia!',
      rewardSickle: 0,
      rewardStars: 0,
      rewardSand: 0,
    };
  }
  const rf = ensureRiverFishingState(sim);
  const entry = rf.almanac[speciesId];
  if (!sim.state.sandboxMode && (!entry || entry.caughtCount < 2)) {
    return {
      ok: false,
      msg: `Cần câu được ít nhất 2 con ${sp.nameVi} (hiện có ${entry?.caughtCount ?? 0}) để giữ 1 tiêu bản và giao 1 con cho Hoàng Gia!`,
      rewardSickle: 0,
      rewardStars: 0,
      rewardSand: 0,
    };
  }
  if (!sim.state.sandboxMode && entry) {
    entry.caughtCount = Math.max(1, entry.caughtCount - 1);
  }

  const baseSickle =
    sp.rarity === 'legendary' ? 18_000 : sp.rarity === 'epic' ? 12_000 : 7_500;
  const squadMult = getActiveValleyBuffsAndSquad(sim.state).orderSickleMult;
  const rewardSickle = Math.round((baseSickle * squadMult) / 100) * 100;
  const rewardStars = sp.rarity === 'legendary' ? 3 : 2;
  const rewardSand = sp.rarity === 'legendary' ? 2 : 1;

  sim.state.galleons += rewardSickle;
  sim.state.finance.shopRevenue += rewardSickle;
  if (sim.state.match3) {
    sim.state.match3.stars += rewardStars;
    sim.state.match3.totalStarsEarned += rewardStars;
  }
  sim.state.timeSand = Math.min(999, Math.max(0, Math.floor(sim.state.timeSand ?? 0)) + rewardSand);
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({
      sickle: rewardSickle,
      stars: rewardStars,
      sand: rewardSand,
    });
  }

  const alch = ensureValleyAlchemyState(sim);
  alch.royalOrdersCompleted += 1;
  sim.addXp(55);
  sim.recordFarmScoreAction('fishing_catch', {
    pointsOverride: 50,
    labelOverrideVi: `Đơn Hải Sản Hoàng Gia (${sp.nameVi})`,
  });
  sim.audio.playLevelUp();
  const msg = `🐟 Giao Đơn Hoàng Gia (${sp.nameVi}): +${rewardSickle.toLocaleString('vi-VN')} Sickle · +${rewardStars} Sao · +${rewardSand} Cát!`;
  sim.onToast?.(msg, '👑');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, rewardSickle, rewardStars, rewardSand };
}

/** Rương Thử Thách hàng ngày của Fred & George khi họ có mặt trong Đội Hình Thung Lũng. */
export function claimFredGeorgeDailyChest(
  sim: ParkSimulation,
  nowMs = gameNow()
): { ok: boolean; msg: string; rewardSickle: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Hang Sóc để nhận Rương Quậy Phá của Fred & George!', rewardSickle: 0 };
  }
  const alch = ensureValleyAlchemyState(sim);
  if (
    !alch.activeSquadIds.includes('weasley_twins') ||
    !isSquadMemberUnlocked(sim.state, 'weasley_twins')
  ) {
    return {
      ok: false,
      msg: 'Hãy mở khóa và xếp Fred & George Weasley vào Đội Hình Thung Lũng để mở Rương Quậy Phá hàng ngày!',
      rewardSickle: 0,
    };
  }
  const todayKey = getVietnamCalendarKey(nowMs);
  if (alch.fredGeorgeChestDayKey === todayKey) {
    return { ok: false, msg: 'Bạn đã mở Rương Quậy Phá của Fred & George hôm nay rồi!', rewardSickle: 0 };
  }
  alch.fredGeorgeChestDayKey = todayKey;
  const rewardSickle = 3_500 + Math.min(4_500, Math.max(1, sim.state.level) * 150);
  sim.state.galleons += rewardSickle;
  const prevDew = Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0));
  sim.state.morningDewPhials = Math.max(prevDew, Math.min(999, prevDew + 1));
  sim.grantPhoenixTalisman(1);
  if (typeof sim.creditVerifiedMilestoneGrant === 'function') {
    sim.creditVerifiedMilestoneGrant({ sickle: rewardSickle });
  }
  sim.audio.playLevelUp();
  const msg = `🎆 Rương Quậy Phá Fred & George: +${rewardSickle.toLocaleString('vi-VN')} Sickle · +1 Sương Mai · +1 Bùa Phượng Hoàng!`;
  sim.onToast?.(msg, '🎆');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, rewardSickle };
}
