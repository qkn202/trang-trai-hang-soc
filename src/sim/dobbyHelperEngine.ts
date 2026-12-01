import {
  computeEconomicCycleSeconds,
  FARM_CROPS,
  FARM_GOODS,
  formatDurationCompactVi,
  getCatalogItem,
  getFarmItemMeta,
  PASTURE_ANIMALS,
} from '../data/catalog';
import type { FarmCropId, FarmGoodId, FarmItemId, GameState } from '../types/game';
import type { ParkSimulation } from './simulation';

export const DOBBY_HIRE_6H_MS = 6 * 3600_000;
export const DOBBY_HIRE_12H_MS = 12 * 3600_000;
export const DOBBY_HIRE_6H_SICKLE = 18_000;
export const DOBBY_HIRE_12H_SICKLE = 32_000;
export const DOBBY_MAX_STACK_DURATION_MS = 48 * 3600_000;
export const DOBBY_BASKET_CAPACITY = 24;
export const DOBBY_AGUAMENTI_REDUCTION_RATIO = 0.25;
export const DOBBY_PASTURE_FEED_REDUCTION_RATIO = 0.35;

/** Các món bánh/súp đặc sản dùng mời Dobby làm việc miễn phí 6 giờ */
export const DOBBY_FREE_MEAL_GOODS: readonly FarmGoodId[] = [
  'pumpkin_pie',
  'cinnamon_apple_pie',
  'cream_mushroom_soup',
];

export type DobbyHirePlan = '6h_sickle' | '12h_sickle' | '6h_meal';

export interface DobbyHelperState {
  expiresAt: number;
  lastTickAt: number;
  basket: Partial<Record<FarmItemId, number>>;
  pendingSickle: number;
  totalPlotsWatered: number;
  totalPasturesTended: number;
  totalItemsCollected: number;
  totalHires: number;
  lastActionVi: string;
}

export interface GameStateWithDobbyHelper extends GameState {
  dobbyHelper?: DobbyHelperState;
}

export interface DobbyTickSummary {
  active: boolean;
  wateredPlots: number;
  tendedPastures: number;
  harvestedCrops: number;
  harvestedPastures: number;
  itemsAddedToBasket: number;
  basketUsed: number;
  basketCapacity: number;
}

function resolveState(stateOrSim: ParkSimulation | GameState): GameStateWithDobbyHelper {
  return ('state' in stateOrSim ? stateOrSim.state : stateOrSim) as GameStateWithDobbyHelper;
}

export function createInitialDobbyHelperState(): DobbyHelperState {
  return {
    expiresAt: 0,
    lastTickAt: 0,
    basket: {},
    pendingSickle: 0,
    totalPlotsWatered: 0,
    totalPasturesTended: 0,
    totalItemsCollected: 0,
    totalHires: 0,
    lastActionVi: 'Dobby đang ôm chiếc vớ tự do chờ lệnh chăm sóc khu vườn Hang Sóc!',
  };
}

export function getDobbyBasketCount(dobby: Pick<DobbyHelperState, 'basket'>): number {
  let sum = 0;
  for (const val of Object.values(dobby.basket)) {
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      sum += Math.floor(val);
    }
  }
  return sum;
}

export function sanitizeDobbyHelperState(
  raw: Partial<DobbyHelperState> | undefined | null
): DobbyHelperState {
  const base = createInitialDobbyHelperState();
  if (!raw || typeof raw !== 'object') return base;

  const cleanBasket: Partial<Record<FarmItemId, number>> = {};
  let runningTotal = 0;
  if (raw.basket && typeof raw.basket === 'object') {
    for (const [key, rawQty] of Object.entries(raw.basket)) {
      if (!(key in FARM_CROPS || key in FARM_GOODS)) continue;
      const qty = Math.max(0, Math.floor(Number(rawQty) || 0));
      if (qty <= 0) continue;
      const allowed = Math.min(qty, Math.max(0, DOBBY_BASKET_CAPACITY - runningTotal));
      if (allowed > 0) {
        cleanBasket[key as FarmItemId] = allowed;
        runningTotal += allowed;
      }
      if (runningTotal >= DOBBY_BASKET_CAPACITY) break;
    }
  }

  return {
    expiresAt:
      typeof raw.expiresAt === 'number' && Number.isFinite(raw.expiresAt) && raw.expiresAt > 0
        ? Math.round(raw.expiresAt)
        : 0,
    lastTickAt:
      typeof raw.lastTickAt === 'number' && Number.isFinite(raw.lastTickAt) && raw.lastTickAt > 0
        ? Math.round(raw.lastTickAt)
        : 0,
    basket: cleanBasket,
    pendingSickle: Math.max(0, Math.min(999_999, Math.floor(Number(raw.pendingSickle) || 0))),
    totalPlotsWatered: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalPlotsWatered) || 0))),
    totalPasturesTended: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalPasturesTended) || 0))),
    totalItemsCollected: Math.max(0, Math.min(999_999, Math.floor(Number(raw.totalItemsCollected) || 0))),
    totalHires: Math.max(0, Math.min(99_999, Math.floor(Number(raw.totalHires) || 0))),
    lastActionVi:
      typeof raw.lastActionVi === 'string' && raw.lastActionVi.trim().length > 0
        ? raw.lastActionVi.slice(0, 180)
        : base.lastActionVi,
  };
}

export function ensureDobbyHelperState(
  stateOrSim: ParkSimulation | GameState
): DobbyHelperState {
  const state = resolveState(stateOrSim);
  if (!state.dobbyHelper || typeof state.dobbyHelper !== 'object') {
    state.dobbyHelper = createInitialDobbyHelperState();
  } else if (!state.dobbyHelper.basket || typeof state.dobbyHelper.basket !== 'object') {
    state.dobbyHelper = sanitizeDobbyHelperState(state.dobbyHelper);
  }
  return state.dobbyHelper;
}

export function isDobbyHelperActive(
  stateOrSim: ParkSimulation | GameState,
  nowMs = Date.now()
): boolean {
  const dobby = ensureDobbyHelperState(stateOrSim);
  return dobby.expiresAt > nowMs;
}

export function getDobbyRemainingSec(
  stateOrSim: ParkSimulation | GameState,
  nowMs = Date.now()
): number {
  const dobby = ensureDobbyHelperState(stateOrSim);
  return Math.max(0, Math.ceil((dobby.expiresAt - nowMs) / 1000));
}

export function findAvailableDobbyMeal(sim: ParkSimulation): FarmGoodId | null {
  for (const gid of DOBBY_FREE_MEAL_GOODS) {
    if (sim.getFarmItemCount(gid) >= 1) return gid;
  }
  return null;
}

export function hireDobbyHelper(
  sim: ParkSimulation,
  plan: DobbyHirePlan,
  options?: { mealGoodId?: FarmGoodId; nowMs?: number }
): { ok: boolean; msg: string; expiresAt: number } {
  const nowMs = options?.nowMs ?? Date.now();
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để mời Trợ Lý Gia Tinh Dobby!',
      expiresAt: 0,
    };
  }
  const dobby = ensureDobbyHelperState(sim);
  let durationMs = DOBBY_HIRE_6H_MS;
  let paymentNote = '';

  if (plan === '6h_sickle') {
    if (!sim.state.sandboxMode && sim.state.galleons < DOBBY_HIRE_6H_SICKLE) {
      return {
        ok: false,
        msg: `Cần ${DOBBY_HIRE_6H_SICKLE} Sickle để mời Dobby chăm vườn 6 giờ!`,
        expiresAt: dobby.expiresAt,
      };
    }
    if (!sim.state.sandboxMode) {
      sim.state.galleons -= DOBBY_HIRE_6H_SICKLE;
      sim.state.finance.staffWagesPaid += DOBBY_HIRE_6H_SICKLE;
    }
    durationMs = DOBBY_HIRE_6H_MS;
    paymentNote = `−${DOBBY_HIRE_6H_SICKLE} Sickle`;
  } else if (plan === '12h_sickle') {
    if (!sim.state.sandboxMode && sim.state.galleons < DOBBY_HIRE_12H_SICKLE) {
      return {
        ok: false,
        msg: `Cần ${DOBBY_HIRE_12H_SICKLE} Sickle để mời Dobby chăm vườn 12 giờ!`,
        expiresAt: dobby.expiresAt,
      };
    }
    if (!sim.state.sandboxMode) {
      sim.state.galleons -= DOBBY_HIRE_12H_SICKLE;
      sim.state.finance.staffWagesPaid += DOBBY_HIRE_12H_SICKLE;
    }
    durationMs = DOBBY_HIRE_12H_MS;
    paymentNote = `−${DOBBY_HIRE_12H_SICKLE} Sickle`;
  } else {
    const requestedMeal = options?.mealGoodId;
    const mealId: FarmGoodId | null =
      requestedMeal && DOBBY_FREE_MEAL_GOODS.includes(requestedMeal)
        ? sim.state.sandboxMode || sim.getFarmItemCount(requestedMeal) >= 1
          ? requestedMeal
          : null
        : findAvailableDobbyMeal(sim);

    if (!mealId) {
      return {
        ok: false,
        msg: 'Cần 1 Bánh Bí Ngô Kem Mật, Bánh Táo Quế hoặc Súp Nấm Kem trong Kho Đỏ để mời Dobby 6 giờ miễn phí!',
        expiresAt: dobby.expiresAt,
      };
    }
    if (!sim.state.sandboxMode) {
      sim.consumeFarmItemFromBarn(mealId, 1);
    }
    durationMs = DOBBY_HIRE_6H_MS;
    paymentNote = `mời 1 ${FARM_GOODS[mealId].name}`;
  }

  const baseStart = Math.max(nowMs, dobby.expiresAt);
  dobby.expiresAt = Math.min(nowMs + DOBBY_MAX_STACK_DURATION_MS, baseStart + durationMs);
  dobby.totalHires += 1;
  dobby.lastActionVi = `Dobby đã đội chiếc vớ tự do và bắt đầu tuần tra tưới ruộng, chăm thú!`;

  tickDobbyHelper(sim, nowMs, true);

  sim.audio.playSpell();
  const leftSec = Math.max(1, Math.ceil((dobby.expiresAt - nowMs) / 1000));
  const msg = `Dobby nhận việc thành công (${paymentNote} · hiệu lực ${formatDurationCompactVi(leftSec)}): tự tưới Aguamenti −25%, chăm đồng cỏ & gom nông sản vào giỏ!`;
  sim.onToast?.(msg, '🧙');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, expiresAt: dobby.expiresAt };
}

/**
 * Gọi định kỳ trong `sim.update()` — khi Dobby đang hoạt động (`expiresAt > nowMs`),
 * tự động tưới Aguamenti (−25% thời gian), cho ăn đồng cỏ và thu hoạch nông sản/sản vật chín vào giỏ Dobby (tối đa 24 món).
 */
export function tickDobbyHelper(
  sim: ParkSimulation,
  nowMs = Date.now(),
  silent = true
): DobbyTickSummary {
  const dobby = ensureDobbyHelperState(sim);
  let basketUsed = getDobbyBasketCount(dobby);
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview || dobby.expiresAt <= nowMs) {
    return {
      active: false,
      wateredPlots: 0,
      tendedPastures: 0,
      harvestedCrops: 0,
      harvestedPastures: 0,
      itemsAddedToBasket: 0,
      basketUsed,
      basketCapacity: DOBBY_BASKET_CAPACITY,
    };
  }

  let wateredPlots = 0;
  let tendedPastures = 0;
  let harvestedCrops = 0;
  let harvestedPastures = 0;
  let itemsAddedToBasket = 0;

  for (const b of sim.state.buildings) {
    if (nowMs < b.constructEndsAt) continue;
    const item = getCatalogItem(b.itemId);
    if (!item) continue;

    // 1. Auto-water unwatered growing farmland plots (Aguamenti -25% time)
    if (item.isFarmlandPlot && b.cropId && b.cropReadyAt) {
      if (nowMs < b.cropReadyAt && !b.cropWateredBoost) {
        const leftMs = b.cropReadyAt - nowMs;
        const savedMs = Math.max(3000, Math.round(leftMs * DOBBY_AGUAMENTI_REDUCTION_RATIO));
        b.cropReadyAt = Math.max(nowMs + 1000, b.cropReadyAt - savedMs);
        b.cropWateredBoost = true;
        wateredPlots += 1;
      } else if (nowMs >= b.cropReadyAt && basketUsed < DOBBY_BASKET_CAPACITY) {
        // 3a. Collect ready crop into Dobby's basket (up to capacity 24)
        const crop = FARM_CROPS[b.cropId as FarmCropId];
        if (crop) {
          const yieldQty = Math.max(1, crop.yieldQty + (b.stars >= 3 ? 1 : 0));
          const space = DOBBY_BASKET_CAPACITY - basketUsed;
          const toBasket = Math.min(yieldQty, space);
          const overflow = yieldQty - toBasket;

          dobby.basket[crop.id] = (dobby.basket[crop.id] ?? 0) + toBasket;
          basketUsed += toBasket;
          itemsAddedToBasket += toBasket;
          if (overflow > 0) {
            dobby.pendingSickle += overflow * crop.sellValue;
          }

          b.harvestCycleCount = (b.harvestCycleCount ?? 0) + 1;
          b.cropId = undefined;
          b.cropPlantedAt = undefined;
          b.cropReadyAt = undefined;
          b.cropWateredBoost = false;
          b.cropRotatedBonus = false;
          b.cropCompostBoost = false;
          b.readyBubbles = 0;
          b.storedSickle = 0;
          b.storedXp = 0;
          harvestedCrops += 1;
        }
      }
    }

    // 2. Auto-feed/tend animal pastures & collect ready produce into Dobby's basket
    if (item.isAnimalPasturePlot && b.pastureAnimalId && b.pastureReadyAt) {
      if (nowMs < b.pastureReadyAt && !b.pastureFedBoost) {
        const leftMs = b.pastureReadyAt - nowMs;
        const savedMs = Math.max(3000, Math.round(leftMs * DOBBY_PASTURE_FEED_REDUCTION_RATIO));
        b.pastureReadyAt = Math.max(nowMs + 1000, b.pastureReadyAt - savedMs);
        b.pastureFedBoost = true;
        tendedPastures += 1;
      } else if (nowMs >= b.pastureReadyAt && basketUsed < DOBBY_BASKET_CAPACITY) {
        const animal = PASTURE_ANIMALS[b.pastureAnimalId];
        if (animal) {
          const goodMeta = FARM_GOODS[animal.goodId];
          const yieldQty = Math.max(1, animal.yieldQty + (b.stars >= 3 ? 1 : 0));
          const space = DOBBY_BASKET_CAPACITY - basketUsed;
          const toBasket = Math.min(yieldQty, space);
          const overflow = yieldQty - toBasket;

          dobby.basket[animal.goodId] = (dobby.basket[animal.goodId] ?? 0) + toBasket;
          basketUsed += toBasket;
          itemsAddedToBasket += toBasket;
          if (overflow > 0 && goodMeta) {
            dobby.pendingSickle += overflow * goodMeta.sellValue;
          }
          sim.state.herbalCompost = Math.min(
            99_999,
            Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1
          );

          b.harvestCycleCount = (b.harvestCycleCount ?? 0) + 1;
          const nextCycleSec = computeEconomicCycleSeconds(b.harvestCycleCount, animal.cycleSec);
          const nextCycleMs = sim.state.sandboxMode ? 5000 : nextCycleSec * 1000;
          b.pastureStockedAt = nowMs;
          b.pastureReadyAt = nowMs + nextCycleMs;
          b.pastureFedBoost = false;
          b.pastureGourmetBoost = false;
          b.readyBubbles = 0;
          b.storedSickle = 0;
          b.storedXp = 0;
          harvestedPastures += 1;
        }
      }
    }
  }

  dobby.lastTickAt = nowMs;
  if (wateredPlots > 0) dobby.totalPlotsWatered += wateredPlots;
  if (tendedPastures > 0) dobby.totalPasturesTended += tendedPastures;
  if (itemsAddedToBasket > 0) dobby.totalItemsCollected += itemsAddedToBasket;

  const actions: string[] = [];
  if (wateredPlots > 0) actions.push(`tưới ${wateredPlots} luống Aguamenti`);
  if (tendedPastures > 0) actions.push(`chăm ${tendedPastures} đồng cỏ`);
  if (itemsAddedToBasket > 0) actions.push(`gom ${itemsAddedToBasket} món vào giỏ (${basketUsed}/${DOBBY_BASKET_CAPACITY})`);
  if (actions.length > 0) {
    dobby.lastActionVi = `Dobby vừa ${actions.join(', ')}!`;
    if (!silent) {
      sim.onUiChange?.();
    }
  }

  return {
    active: true,
    wateredPlots,
    tendedPastures,
    harvestedCrops,
    harvestedPastures,
    itemsAddedToBasket,
    basketUsed,
    basketCapacity: DOBBY_BASKET_CAPACITY,
  };
}

export function claimDobbyBasket(
  sim: ParkSimulation
): {
  ok: boolean;
  msg: string;
  movedCount: number;
  remainingInBasket: number;
  claimedSickle: number;
  claimedXp: number;
} {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để nhận nông sản từ giỏ Dobby!',
      movedCount: 0,
      remainingInBasket: 0,
      claimedSickle: 0,
      claimedXp: 0,
    };
  }
  const dobby = ensureDobbyHelperState(sim);
  const totalInBasket = getDobbyBasketCount(dobby);
  const pendingSickle = Math.max(0, Math.floor(dobby.pendingSickle || 0));

  if (totalInBasket <= 0 && pendingSickle <= 0) {
    return {
      ok: false,
      msg: 'Giỏ thu hoạch của Dobby hiện đang trống!',
      movedCount: 0,
      remainingInBasket: 0,
      claimedSickle: 0,
      claimedXp: 0,
    };
  }

  let movedCount = 0;
  const movedSummaryParts: string[] = [];
  const entries = Object.entries(dobby.basket) as Array<[FarmItemId, number]>;
  for (const [itemId, rawQty] of entries) {
    const qty = Math.max(0, Math.floor(rawQty || 0));
    if (qty <= 0) {
      delete dobby.basket[itemId];
      continue;
    }
    const added = sim.addFarmItemToBarn(itemId, qty);
    if (added > 0) {
      movedCount += added;
      const meta = getFarmItemMeta(itemId);
      if (movedSummaryParts.length < 3) {
        movedSummaryParts.push(`+${added} ${meta.name}`);
      }
      const left = qty - added;
      if (left <= 0) {
        delete dobby.basket[itemId];
      } else {
        dobby.basket[itemId] = left;
      }
    }
  }

  const remainingInBasket = getDobbyBasketCount(dobby);
  if (movedCount === 0 && pendingSickle === 0) {
    return {
      ok: false,
      msg: 'Kho Nông Sản Đỏ đã đầy — hãy giải phóng bớt chỗ rồi nhận giỏ Dobby nhé!',
      movedCount: 0,
      remainingInBasket,
      claimedSickle: 0,
      claimedXp: 0,
    };
  }

  const claimedXp = movedCount * 2;
  if (pendingSickle > 0) {
    sim.state.galleons += pendingSickle;
    sim.state.finance.harvestRevenue += pendingSickle;
    dobby.pendingSickle = 0;
    sim.onRewardFly?.('galleons', pendingSickle);
  }
  if (claimedXp > 0) {
    sim.addXp(claimedXp);
    sim.addHarvestFeastPoints(Math.min(18, Math.max(4, movedCount)));
  }

  sim.audio.playHarvestBubble();
  const detailText = movedSummaryParts.join(', ');
  const sickleTag = pendingSickle > 0 ? ` · +${pendingSickle} Sickle` : '';
  const remainTag =
    remainingInBasket > 0 ? ` (còn ${remainingInBasket} món giữ an toàn trong giỏ vì Kho Đỏ đầy)` : '';
  const msg = `Nhận giỏ Dobby (${movedCount} món: ${detailText || 'thu hoạch'}${sickleTag} · +${claimedXp} XP)${remainTag}!`;

  dobby.lastActionVi = `Bạn vừa nhận ${movedCount} nông sản từ giỏ của Dobby vào Kho Đỏ!`;
  sim.onToast?.(msg, '🧺');
  sim.saveToStorage();
  sim.onUiChange?.();

  return {
    ok: true,
    msg,
    movedCount,
    remainingInBasket,
    claimedSickle: pendingSickle,
    claimedXp,
  };
}
