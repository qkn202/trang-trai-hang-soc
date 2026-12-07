import { FARM_CROPS, FARM_GOODS, formatDurationCompactVi, getFarmItemMeta } from '../data/catalog';
import type { FarmCropId, FarmGoodId, FarmItemId, GameState } from '../types/game';
import type { ParkSimulation } from './simulation';

export const EXPRESS_STAY_DURATION_MS = 6 * 3600_000; // 6 giờ đỗ tại ga Hogsmeade
export const EXPRESS_RESTOCK_DURATION_MS = 4 * 3600_000; // 4 giờ quay về tiếp hàng
export const EXPRESS_CRATE_COUNT = 3;
export const EXPRESS_MAX_HELP_PER_TRAIN = 1;
export const EXPRESS_EARLY_CALL_SAND_COST = 2;

export type HogwartsExpressPhase = 'docked' | 'restocking';

export interface HogwartsExpressCrate {
  index: 0 | 1 | 2;
  itemId: FarmItemId;
  qty: number;
  loaded: boolean;
  rewardSickle: number;
  rewardXp: number;
  rewardFeastPoints: number;
  helpRequested: boolean;
  helpRequestedAt?: number;
  helpFulfilled: boolean;
  helperName?: string;
  helperEmoji?: string;
}

export interface HogwartsExpressTreasurePreview {
  rewardStars: number;
  rewardSickle: number;
  rewardXp: number;
  rewardFeastPoints: number;
  supplyKind: 'morning_dew' | 'herbal_compost';
  supplyQty: number;
  supplyLabelVi: string;
}

export interface HogwartsExpressState {
  trainNumber: number;
  phase: HogwartsExpressPhase;
  phaseStartedAt: number;
  phaseEndsAt: number;
  crates: HogwartsExpressCrate[];
  trainsDispatched: number;
  cratesLoadedTotal: number;
  helpRequestsUsedThisTrain: number;
}

export interface GameStateWithHogwartsExpress extends GameState {
  hogwartsExpress?: HogwartsExpressState;
}

const EXPRESS_GOOD_POOL: ReadonlyArray<{ id: FarmGoodId; minLevel: number }> = [
  { id: 'cinnamon_apple_pie', minLevel: 1 },
  { id: 'fine_wheat_flour', minLevel: 1 },
  { id: 'farm_egg_wool', minLevel: 1 },
  { id: 'creamy_dairy_milk', minLevel: 1 },
  { id: 'pumpkin_pie', minLevel: 2 },
  { id: 'blossom_honey_jar', minLevel: 3 },
  { id: 'weasley_sweater_w', minLevel: 3 },
  { id: 'honey_apple_cider', minLevel: 4 },
  { id: 'cream_mushroom_soup', minLevel: 5 },
  { id: 'frothy_butterbeer', minLevel: 6 },
  { id: 'choc_frog_sweet', minLevel: 6 },
  { id: 'sprout_growth_elixir', minLevel: 6 },
  { id: 'floral_bouquet_gift', minLevel: 6 },
];

function hashExpressSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function resolveState(stateOrSim: ParkSimulation | GameState): GameStateWithHogwartsExpress {
  return ('state' in stateOrSim ? stateOrSim.state : stateOrSim) as GameStateWithHogwartsExpress;
}

export function buildHogwartsExpressCrates(
  level: number,
  trainNumber: number
): HogwartsExpressCrate[] {
  const safeLv = Math.max(1, Math.floor(level || 1));
  const safeTrain = Math.max(1, Math.floor(trainNumber || 1));
  const seed = hashExpressSeed(`hogwarts_express#${safeTrain}#lv${Math.min(50, Math.floor(safeLv / 2))}`);

  const unlockedCrops = (Object.keys(FARM_CROPS) as FarmCropId[]).filter(
    (cid) => !cid.startsWith('yule_') && !cid.startsWith('vn_') && FARM_CROPS[cid].unlockLevel <= safeLv
  );
  const cropPool: FarmCropId[] = unlockedCrops.length > 0 ? unlockedCrops : ['ottery_wheat'];

  const unlockedGoods = EXPRESS_GOOD_POOL.filter(
    (g) => g.minLevel <= safeLv && g.id in FARM_GOODS
  ).map((g) => g.id);
  const goodPool: FarmGoodId[] = unlockedGoods.length > 0 ? unlockedGoods : ['cinnamon_apple_pie'];

  // Crate 0: Fresh Farm Crop (scaled qty 3..7)
  const cropId = cropPool[seed % cropPool.length];
  const cropMeta = FARM_CROPS[cropId];
  const cropQty = Math.min(7, 3 + Math.floor(safeLv / 6) + ((seed >>> 2) % 2));

  // Crate 1: Artisan Workshop Good (scaled qty 1..3)
  const good1Id = goodPool[(seed >>> 5) % goodPool.length];
  const good1Meta = FARM_GOODS[good1Id];
  const good1Qty = Math.min(3, 1 + Math.floor(safeLv / 10));

  // Crate 2: Distinct high-value crop or second workshop good
  const useSecondGood = safeLv >= 3 && goodPool.length > 1 && ((seed >>> 9) & 1) === 1;
  let crate2ItemId: FarmItemId;
  let crate2Qty: number;
  if (useSecondGood) {
    const idx = ((seed >>> 11) + 1) % goodPool.length;
    crate2ItemId =
      goodPool[idx] === good1Id ? goodPool[(idx + 1) % goodPool.length] : goodPool[idx];
    crate2Qty = Math.min(3, 1 + Math.floor(safeLv / 12));
  } else {
    const idx = ((seed >>> 11) + 1) % cropPool.length;
    crate2ItemId =
      cropPool.length > 1 && cropPool[idx] === cropId
        ? cropPool[(idx + 1) % cropPool.length]
        : cropPool[idx];
    crate2Qty = Math.min(6, 2 + Math.floor(safeLv / 7));
  }
  const crate2Meta = getFarmItemMeta(crate2ItemId);

  return [
    {
      index: 0,
      itemId: cropId,
      qty: cropQty,
      loaded: false,
      rewardSickle: Math.max(24, Math.round(cropMeta.sellValue * cropQty * 1.45) + 12),
      rewardXp: 18 + Math.min(20, safeLv),
      rewardFeastPoints: 10,
      helpRequested: false,
      helpFulfilled: false,
    },
    {
      index: 1,
      itemId: good1Id,
      qty: good1Qty,
      loaded: false,
      rewardSickle: Math.max(36, Math.round(good1Meta.sellValue * good1Qty * 1.55) + 16),
      rewardXp: 24 + Math.min(25, safeLv),
      rewardFeastPoints: 14,
      helpRequested: false,
      helpFulfilled: false,
    },
    {
      index: 2,
      itemId: crate2ItemId,
      qty: crate2Qty,
      loaded: false,
      rewardSickle: Math.max(42, Math.round(crate2Meta.sellValue * crate2Qty * 1.6) + 18),
      rewardXp: 28 + Math.min(30, safeLv),
      rewardFeastPoints: 16,
      helpRequested: false,
      helpFulfilled: false,
    },
  ];
}

export function getHogwartsExpressTreasurePreview(
  level: number,
  trainNumber: number
): HogwartsExpressTreasurePreview {
  const safeLv = Math.max(1, Math.floor(level || 1));
  const safeTrain = Math.max(1, Math.floor(trainNumber || 1));
  const rewardStars = safeTrain % 3 === 0 || safeLv >= 12 ? 2 : 1;
  const rewardSickle = 110 + Math.min(200, safeLv * 6) + (safeTrain % 5 === 0 ? 45 : 0);
  const rewardXp = 42 + Math.min(48, safeLv * 2);
  const supplyKind: 'morning_dew' | 'herbal_compost' =
    safeTrain % 2 === 1 ? 'morning_dew' : 'herbal_compost';
  const supplyQty = 2;
  const supplyLabelVi =
    supplyKind === 'morning_dew' ? `+${supplyQty} Bình Sương Mai` : `+${supplyQty} Phân Ủ Thảo Dược`;

  return {
    rewardStars,
    rewardSickle,
    rewardXp,
    rewardFeastPoints: 25,
    supplyKind,
    supplyQty,
    supplyLabelVi,
  };
}

export function createInitialHogwartsExpressState(
  level = 1,
  nowMs = Date.now()
): HogwartsExpressState {
  return {
    trainNumber: 1,
    phase: 'docked',
    phaseStartedAt: nowMs,
    phaseEndsAt: nowMs + EXPRESS_STAY_DURATION_MS,
    crates: buildHogwartsExpressCrates(level, 1),
    trainsDispatched: 0,
    cratesLoadedTotal: 0,
    helpRequestsUsedThisTrain: 0,
  };
}

export function sanitizeHogwartsExpressState(
  raw: Partial<HogwartsExpressState> | undefined | null,
  level = 1,
  nowMs = Date.now()
): HogwartsExpressState {
  if (!raw || typeof raw !== 'object') {
    return createInitialHogwartsExpressState(level, nowMs);
  }
  const trainNumber = Math.max(1, Math.min(99_999, Math.floor(Number(raw.trainNumber) || 1)));
  const phase: HogwartsExpressPhase = raw.phase === 'restocking' ? 'restocking' : 'docked';
  const defaultDuration =
    phase === 'docked' ? EXPRESS_STAY_DURATION_MS : EXPRESS_RESTOCK_DURATION_MS;
  const phaseStartedAt =
    typeof raw.phaseStartedAt === 'number' && Number.isFinite(raw.phaseStartedAt) && raw.phaseStartedAt > 0
      ? Math.round(raw.phaseStartedAt)
      : nowMs;
  const phaseEndsAt =
    typeof raw.phaseEndsAt === 'number' && Number.isFinite(raw.phaseEndsAt) && raw.phaseEndsAt > 0
      ? Math.round(raw.phaseEndsAt)
      : phaseStartedAt + defaultDuration;

  const fallbackCrates = buildHogwartsExpressCrates(level, trainNumber);
  const rawCrates = Array.isArray(raw.crates) ? raw.crates : [];
  const crates: HogwartsExpressCrate[] = fallbackCrates.map((fb, idx) => {
    const c = rawCrates[idx];
    if (
      !c ||
      typeof c !== 'object' ||
      typeof c.itemId !== 'string' ||
      !(c.itemId in FARM_CROPS || c.itemId in FARM_GOODS)
    ) {
      return fb;
    }
    return {
      index: idx as 0 | 1 | 2,
      itemId: c.itemId as FarmItemId,
      qty: Math.max(1, Math.min(20, Math.floor(Number(c.qty) || fb.qty))),
      loaded: Boolean(c.loaded),
      rewardSickle: Math.max(10, Math.min(5000, Math.floor(Number(c.rewardSickle) || fb.rewardSickle))),
      rewardXp: Math.max(5, Math.min(500, Math.floor(Number(c.rewardXp) || fb.rewardXp))),
      rewardFeastPoints: Math.max(
        5,
        Math.min(100, Math.floor(Number(c.rewardFeastPoints) || fb.rewardFeastPoints))
      ),
      helpRequested: Boolean(c.helpRequested),
      helpRequestedAt:
        typeof c.helpRequestedAt === 'number' && Number.isFinite(c.helpRequestedAt) && c.helpRequestedAt > 0
          ? Math.round(c.helpRequestedAt)
          : undefined,
      helpFulfilled: Boolean(c.helpFulfilled),
      helperName: typeof c.helperName === 'string' ? c.helperName.slice(0, 48) : undefined,
      helperEmoji: typeof c.helperEmoji === 'string' ? c.helperEmoji.slice(0, 8) : undefined,
    };
  });

  const helpCountFromCrates = crates.filter((c) => c.helpRequested).length;
  return {
    trainNumber,
    phase,
    phaseStartedAt,
    phaseEndsAt,
    crates,
    trainsDispatched: Math.max(0, Math.min(99_999, Math.floor(Number(raw.trainsDispatched) || 0))),
    cratesLoadedTotal: Math.max(0, Math.min(999_999, Math.floor(Number(raw.cratesLoadedTotal) || 0))),
    helpRequestsUsedThisTrain: Math.max(
      helpCountFromCrates,
      Math.min(EXPRESS_MAX_HELP_PER_TRAIN, Math.floor(Number(raw.helpRequestsUsedThisTrain) || 0))
    ),
  };
}

export function ensureHogwartsExpressState(
  stateOrSim: ParkSimulation | GameState,
  nowMs = Date.now()
): HogwartsExpressState {
  const state = resolveState(stateOrSim);
  if (!state.hogwartsExpress || typeof state.hogwartsExpress !== 'object') {
    state.hogwartsExpress = createInitialHogwartsExpressState(state.level, nowMs);
  } else if (!Array.isArray(state.hogwartsExpress.crates) || state.hogwartsExpress.crates.length !== EXPRESS_CRATE_COUNT) {
    state.hogwartsExpress = sanitizeHogwartsExpressState(state.hogwartsExpress, state.level, nowMs);
  }
  advanceHogwartsExpressSchedule(state, nowMs);
  return state.hogwartsExpress;
}

function advanceHogwartsExpressSchedule(
  state: GameStateWithHogwartsExpress,
  nowMs: number
): boolean {
  const exp = state.hogwartsExpress;
  if (!exp) return false;
  let transitioned = false;
  let guard = 0;

  while (nowMs >= exp.phaseEndsAt && guard < 12) {
    guard += 1;
    transitioned = true;
    if (exp.phase === 'docked') {
      const departAt = exp.phaseEndsAt;
      exp.phase = 'restocking';
      exp.phaseStartedAt = departAt;
      exp.phaseEndsAt = departAt + EXPRESS_RESTOCK_DURATION_MS;
    } else {
      const arriveAt = exp.phaseEndsAt;
      exp.trainNumber += 1;
      exp.phase = 'docked';
      exp.phaseStartedAt = arriveAt;
      exp.phaseEndsAt = arriveAt + EXPRESS_STAY_DURATION_MS;
      exp.crates = buildHogwartsExpressCrates(state.level, exp.trainNumber);
      exp.helpRequestsUsedThisTrain = 0;
    }
  }

  // Catch up cleanly if player was offline for many days
  if (nowMs >= exp.phaseEndsAt) {
    exp.trainNumber += 1;
    exp.phase = 'docked';
    exp.phaseStartedAt = nowMs;
    exp.phaseEndsAt = nowMs + EXPRESS_STAY_DURATION_MS;
    exp.crates = buildHogwartsExpressCrates(state.level, exp.trainNumber);
    exp.helpRequestsUsedThisTrain = 0;
    transitioned = true;
  }

  return transitioned;
}

export function tickHogwartsExpress(
  sim: ParkSimulation,
  nowMs = Date.now(),
  silent = true
): { transitioned: boolean; phase: HogwartsExpressPhase; trainNumber: number } {
  const state = resolveState(sim);
  if (!state.hogwartsExpress || typeof state.hogwartsExpress !== 'object') {
    state.hogwartsExpress = createInitialHogwartsExpressState(state.level, nowMs);
  } else if (
    !Array.isArray(state.hogwartsExpress.crates) ||
    state.hogwartsExpress.crates.length !== EXPRESS_CRATE_COUNT
  ) {
    state.hogwartsExpress = sanitizeHogwartsExpressState(state.hogwartsExpress, state.level, nowMs);
  }
  const prevPhase = state.hogwartsExpress.phase;
  const expBefore = state.hogwartsExpress;
  // Nếu tàu đang đỗ ga đã chất đủ 3/3 kiện và đến giờ khởi hành, tự trao Rương Hogsmeade và đồng bộ lịch nguyên tử
  if (
    expBefore.phase === 'docked' &&
    nowMs >= expBefore.phaseEndsAt &&
    expBefore.crates.every((c) => c.loaded) &&
    !sim.isVisitingNeighbor &&
    !sim.isHeadmasterPreview
  ) {
    const departAt = expBefore.phaseEndsAt;
    const disp = dispatchHogwartsExpressInternal(sim, departAt, {
      skipScheduleAdvance: true,
      catchUpNowMs: nowMs,
      silent,
    });
    const expAfter = state.hogwartsExpress!;
    if (disp.ok) {
      return { transitioned: true, phase: expAfter.phase, trainNumber: expAfter.trainNumber };
    }
  }
  const transitioned = advanceHogwartsExpressSchedule(state, nowMs);
  const exp = state.hogwartsExpress!;
  if (transitioned && !silent && !sim.isVisitingNeighbor && !sim.isHeadmasterPreview) {
    if (prevPhase === 'restocking' && exp.phase === 'docked') {
      sim.audio.playTrainWhistle?.();
      sim.onToast?.(`Tàu Hogwarts Express Chuyến #${exp.trainNumber} vừa cập ga Hogsmeade!`, '🚂');
    }
    sim.onUiChange?.();
  }
  return { transitioned, phase: exp.phase, trainNumber: exp.trainNumber };
}

export function getHogwartsExpressReadyBadgeCount(
  sim: ParkSimulation,
  nowMs = Date.now()
): number {
  tickHogwartsExpress(sim, nowMs, true);
  const exp = ensureHogwartsExpressState(sim, nowMs);
  if (exp.phase !== 'docked') return 0;
  if (exp.crates.every((c) => c.loaded)) return 1;
  const sandbox = Boolean(sim.state.sandboxMode);
  return exp.crates.filter((c) => !c.loaded && (sandbox || sim.getFarmItemCount(c.itemId) >= c.qty)).length;
}

export function loadExpressCrate(
  sim: ParkSimulation,
  crateIdx: number,
  nowMs = Date.now()
): { ok: boolean; msg: string; allCratesLoaded: boolean; earnedSickle: number; earnedXp: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để xếp hàng lên Tàu Hogwarts Express!',
      allCratesLoaded: false,
      earnedSickle: 0,
      earnedXp: 0,
    };
  }
  const exp = ensureHogwartsExpressState(sim, nowMs);
  if (exp.phase !== 'docked') {
    const leftSec = Math.max(1, Math.ceil((exp.phaseEndsAt - nowMs) / 1000));
    return {
      ok: false,
      msg: `Tàu Hogwarts Express đang trên hành trình tiếp hàng (còn ${formatDurationCompactVi(leftSec)})!`,
      allCratesLoaded: false,
      earnedSickle: 0,
      earnedXp: 0,
    };
  }
  if (!Number.isInteger(crateIdx) || crateIdx < 0 || crateIdx >= exp.crates.length) {
    return {
      ok: false,
      msg: 'Kiện hàng toa tàu không hợp lệ!',
      allCratesLoaded: false,
      earnedSickle: 0,
      earnedXp: 0,
    };
  }
  const crate = exp.crates[crateIdx];
  if (crate.loaded) {
    return {
      ok: false,
      msg: `Toa #${crateIdx + 1} đã xếp đầy hàng rồi!`,
      allCratesLoaded: exp.crates.every((c) => c.loaded),
      earnedSickle: 0,
      earnedXp: 0,
    };
  }

  const meta = getFarmItemMeta(crate.itemId);
  const have = sim.getFarmItemCount(crate.itemId);
  if (!sim.state.sandboxMode && have < crate.qty) {
    return {
      ok: false,
      msg: `Kho Đỏ còn thiếu ${crate.qty - have} ${meta.name} để xếp lên Toa #${crateIdx + 1}!`,
      allCratesLoaded: false,
      earnedSickle: 0,
      earnedXp: 0,
    };
  }

  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(crate.itemId, crate.qty);
  }
  crate.loaded = true;
  exp.cratesLoadedTotal += 1;

  sim.state.galleons += crate.rewardSickle;
  sim.state.finance.shopRevenue += crate.rewardSickle;
  sim.addXp(crate.rewardXp);
  sim.addHarvestFeastPoints(crate.rewardFeastPoints);
  sim.recordQuestProgress('harvest_galleons', undefined, crate.rewardSickle);
  sim.recordQuestProgress('load_river_boat', undefined, 1);
  sim.recordWeeklyDerbyProgress('cargo_crate', 1, nowMs);
  sim.recordFarmScoreAction('cargo_crate', {
    labelOverrideVi: `Xếp Toa #${crateIdx + 1} Tàu Hogwarts Express`,
    nowMs,
  });

  sim.audio.playCrateCrack?.();
  sim.audio.playCoinChime?.();
  sim.onRewardFly?.('galleons', crate.rewardSickle);

  const allCratesLoaded = exp.crates.every((c) => c.loaded);
  const msg = allCratesLoaded
    ? `Đã xếp đủ 3/3 kiện Tàu #${exp.trainNumber} (+${crate.rewardSickle} Sickle · +${crate.rewardXp} XP) — sẵn sàng khởi hành mở Rương Hogsmeade!`
    : `Xếp Toa #${crateIdx + 1} (${crate.qty} ${meta.name}): +${crate.rewardSickle} Sickle · +${crate.rewardXp} XP · +${crate.rewardFeastPoints} điểm Mùa Gặt!`;

  sim.onToast?.(msg, '📦');
  sim.saveToStorage();
  sim.onUiChange?.();

  return {
    ok: true,
    msg,
    allCratesLoaded,
    earnedSickle: crate.rewardSickle,
    earnedXp: crate.rewardXp,
  };
}

export function requestExpressCrateHelp(
  sim: ParkSimulation,
  crateIdx: number,
  nowMs = Date.now()
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để gọi hàng xóm trợ giúp toa tàu!' };
  }
  const exp = ensureHogwartsExpressState(sim, nowMs);
  if (exp.phase !== 'docked') {
    return { ok: false, msg: 'Tàu Hogwarts Express chưa cập ga!' };
  }
  if (!Number.isInteger(crateIdx) || crateIdx < 0 || crateIdx >= exp.crates.length) {
    return { ok: false, msg: 'Kiện hàng toa tàu không hợp lệ!' };
  }
  const crate = exp.crates[crateIdx];
  if (crate.loaded) {
    return { ok: false, msg: `Toa #${crateIdx + 1} đã được xếp xong rồi!` };
  }
  if (crate.helpRequested) {
    return { ok: false, msg: `Toa #${crateIdx + 1} đã treo cờ cầu cứu bạn bè rồi!` };
  }
  const usedHelp = Math.max(
    exp.helpRequestsUsedThisTrain,
    exp.crates.filter((c) => c.helpRequested).length
  );
  if (usedHelp >= EXPRESS_MAX_HELP_PER_TRAIN) {
    return {
      ok: false,
      msg: `Mỗi chuyến Tàu Hogwarts Express chỉ có thể nhờ bạn bè/Nhà đóng hộ tối đa ${EXPRESS_MAX_HELP_PER_TRAIN} kiện!`,
    };
  }

  crate.helpRequested = true;
  crate.helpRequestedAt = nowMs;
  exp.helpRequestsUsedThisTrain = usedHelp + 1;

  const meta = getFarmItemMeta(crate.itemId);
  const social = sim.state.neighborSocial;
  if (social && Array.isArray(social.activityLog)) {
    social.activityLog.unshift({
      id: `exp_help_req_${exp.trainNumber}_${crateIdx}_${nowMs}`,
      timestamp: nowMs,
      icon: '🦉',
      textVi: `Treo cờ nhờ bạn bè đóng hộ Toa #${crateIdx + 1} Tàu Hogwarts Express (${crate.qty} ${meta.name}).`,
    });
    if (social.activityLog.length > 30) social.activityLog.length = 30;
  }

  sim.audio.playOwlHoot?.(0.03);
  const msg = `Đã phát tín hiệu nhờ Hàng Xóm & thành viên Nhà đóng hộ Toa #${crateIdx + 1} (${crate.qty} ${meta.name})!`;
  sim.onToast?.(msg, '🦉');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function fulfillExpressHelpFromNeighbor(
  sim: ParkSimulation,
  crateIdx: number,
  helperName: string,
  nowMs = Date.now()
): { ok: boolean; msg: string; allCratesLoaded: boolean } {
  const exp = ensureHogwartsExpressState(sim, nowMs);
  if (exp.phase !== 'docked') {
    return { ok: false, msg: 'Chuyến tàu này đã rời ga rồi!', allCratesLoaded: false };
  }
  if (!Number.isInteger(crateIdx) || crateIdx < 0 || crateIdx >= exp.crates.length) {
    return { ok: false, msg: 'Kiện hàng toa tàu không hợp lệ!', allCratesLoaded: false };
  }
  const crate = exp.crates[crateIdx];
  if (crate.loaded) {
    return {
      ok: false,
      msg: `Toa #${crateIdx + 1} đã được đóng xong trước đó!`,
      allCratesLoaded: exp.crates.every((c) => c.loaded),
    };
  }
  if (!crate.helpRequested) {
    return {
      ok: false,
      msg: `Toa #${crateIdx + 1} chưa gửi yêu cầu trợ giúp bạn bè!`,
      allCratesLoaded: false,
    };
  }

  const safeHelper = (helperName || 'Hàng Xóm Hang Sóc').trim().slice(0, 48) || 'Hàng Xóm Hang Sóc';
  crate.loaded = true;
  crate.helpFulfilled = true;
  crate.helperName = safeHelper;
  crate.helperEmoji = '🦉';
  exp.cratesLoadedTotal += 1;

  // Player receives goodwill XP & Harvest Feast points when a friend/House member helps load the crate
  sim.addXp(crate.rewardXp);
  sim.addHarvestFeastPoints(crate.rewardFeastPoints);
  sim.recordQuestProgress('load_river_boat', undefined, 1);

  const meta = getFarmItemMeta(crate.itemId);
  const social = sim.state.neighborSocial;
  if (social && Array.isArray(social.activityLog)) {
    social.activityLog.unshift({
      id: `exp_help_done_${exp.trainNumber}_${crateIdx}_${nowMs}`,
      timestamp: nowMs,
      icon: '🎁',
      textVi: `${safeHelper} vừa đóng hộ Toa #${crateIdx + 1} Tàu Hogwarts Express (${crate.qty} ${meta.name})!`,
    });
    if (social.activityLog.length > 30) social.activityLog.length = 30;
  }

  sim.audio.playHarvestBubble();
  const allCratesLoaded = exp.crates.every((c) => c.loaded);
  const msg = `${safeHelper} đã đóng hộ Toa #${crateIdx + 1} (${crate.qty} ${meta.name})! (+${crate.rewardXp} XP · +${crate.rewardFeastPoints} điểm Mùa Gặt)`;
  sim.onToast?.(msg, '🦉');
  sim.saveToStorage();
  sim.onUiChange?.();

  return { ok: true, msg, allCratesLoaded };
}

interface DispatchExpressInternalOptions {
  skipScheduleAdvance?: boolean;
  catchUpNowMs?: number;
  silent?: boolean;
}

function dispatchHogwartsExpressInternal(
  sim: ParkSimulation,
  nowMs: number,
  opts: DispatchExpressInternalOptions = {}
): {
  ok: boolean;
  msg: string;
  rewardStars: number;
  rewardSickle: number;
  supplyKind?: 'morning_dew' | 'herbal_compost';
  supplyQty: number;
  trainsDispatched: number;
} {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return {
      ok: false,
      msg: 'Hãy về Trang Trại Hang Sóc để cho Tàu Hogwarts Express khởi hành!',
      rewardStars: 0,
      rewardSickle: 0,
      supplyQty: 0,
      trainsDispatched: 0,
    };
  }
  const state = resolveState(sim);
  const exp = opts.skipScheduleAdvance
    ? state.hogwartsExpress ?? createInitialHogwartsExpressState(state.level, nowMs)
    : ensureHogwartsExpressState(sim, nowMs);
  state.hogwartsExpress = exp;

  if (exp.phase !== 'docked') {
    return {
      ok: false,
      msg: 'Tàu Hogwarts Express đang trên đường tiếp hàng cho chuyến kế tiếp!',
      rewardStars: 0,
      rewardSickle: 0,
      supplyQty: 0,
      trainsDispatched: exp.trainsDispatched,
    };
  }
  const allLoaded = exp.crates.every((c) => c.loaded);
  if (!sim.state.sandboxMode && !allLoaded) {
    const remain = exp.crates.filter((c) => !c.loaded).length;
    return {
      ok: false,
      msg: `Còn ${remain} kiện hàng chưa xếp đầy — hãy hoàn tất cả 3 toa để mở Rương Bảo Vật Hogsmeade!`,
      rewardStars: 0,
      rewardSickle: 0,
      supplyQty: 0,
      trainsDispatched: exp.trainsDispatched,
    };
  }

  const treasure = getHogwartsExpressTreasurePreview(sim.state.level, exp.trainNumber);
  const dispatchedTrainNo = exp.trainNumber;

  // Chốt chuyển pha & bắt kịp lịch trình TRƯỚC mọi lời gọi side-effect (addXp/recordFarmScoreAction/saveToStorage/onUiChange)
  // để ngăn re-entrancy ghi đè lên chuyến tàu mới vừa cập ga.
  exp.trainsDispatched += 1;
  const dispatchedTotal = exp.trainsDispatched;
  sim.state.stats.cargoTrainsSent = (sim.state.stats.cargoTrainsSent ?? 0) + 1;
  exp.phase = 'restocking';
  exp.phaseStartedAt = nowMs;
  exp.phaseEndsAt = nowMs + EXPRESS_RESTOCK_DURATION_MS;
  if (typeof opts.catchUpNowMs === 'number') {
    advanceHogwartsExpressSchedule(state, opts.catchUpNowMs);
  }

  if (sim.state.match3) {
    sim.state.match3.stars += treasure.rewardStars;
    sim.state.match3.totalStarsEarned += treasure.rewardStars;
  }
  sim.state.galleons += treasure.rewardSickle;
  sim.state.finance.shopRevenue += treasure.rewardSickle;
  if (treasure.supplyKind === 'morning_dew') {
    sim.state.morningDewPhials = Math.min(
      99,
      Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + treasure.supplyQty
    );
  } else {
    sim.state.herbalCompost = Math.min(
      99_999,
      Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + treasure.supplyQty
    );
  }

  const scoreNowMs = typeof opts.catchUpNowMs === 'number' ? opts.catchUpNowMs : nowMs;
  sim.addXp(treasure.rewardXp);
  sim.addHarvestFeastPoints(treasure.rewardFeastPoints);
  sim.recordQuestProgress('harvest_galleons', undefined, treasure.rewardSickle);
  sim.recordFarmScoreAction('cargo_depart', {
    labelOverrideVi: `Xuất phát Tàu Hogwarts Express #${dispatchedTrainNo}`,
    nowMs: scoreNowMs,
    silentToast: Boolean(opts.silent),
  });

  const msg = `Tàu Hogwarts Express #${dispatchedTrainNo} khởi hành! Mở Rương Hogsmeade: +${treasure.rewardStars} Sao Phép Thuật · ${treasure.supplyLabelVi} · +${treasure.rewardSickle} Sickle!`;
  sim.saveToStorage();

  if (!opts.silent) {
    sim.audio.playTrainWhistle?.();
    sim.audio.playLevelUp();
    sim.onRewardFly?.('stars', treasure.rewardStars);
    sim.onRewardFly?.('galleons', treasure.rewardSickle);
    if (dispatchedTotal % 5 === 0) {
      sim.launchFireworksShow(6);
    }
    sim.onToast?.(msg, '🎁');
    sim.onUiChange?.();
  }

  return {
    ok: true,
    msg,
    rewardStars: treasure.rewardStars,
    rewardSickle: treasure.rewardSickle,
    supplyKind: treasure.supplyKind,
    supplyQty: treasure.supplyQty,
    trainsDispatched: dispatchedTotal,
  };
}

export function dispatchHogwartsExpress(
  sim: ParkSimulation,
  nowMs = Date.now()
): {
  ok: boolean;
  msg: string;
  rewardStars: number;
  rewardSickle: number;
  supplyKind?: 'morning_dew' | 'herbal_compost';
  supplyQty: number;
  trainsDispatched: number;
} {
  return dispatchHogwartsExpressInternal(sim, nowMs);
}

/** Gọi Tàu Hogwarts Express về ga sớm bằng 2 Cát Thời Gian khi tàu đang trong 4h tiếp hàng. */
export function callHogwartsExpressEarly(
  sim: ParkSimulation,
  nowMs = Date.now()
): { ok: boolean; msg: string; trainNumber: number } {
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
    return { ok: false, msg: 'Hãy về Trang Trại Hang Sóc để gọi tàu!', trainNumber: 1 };
  }
  const exp = ensureHogwartsExpressState(sim, nowMs);
  if (exp.phase === 'docked') {
    return { ok: false, msg: 'Tàu Hogwarts Express đang đỗ sẵn tại sân ga rồi!', trainNumber: exp.trainNumber };
  }
  if (!sim.state.sandboxMode && sim.state.timeSand < EXPRESS_EARLY_CALL_SAND_COST) {
    return {
      ok: false,
      msg: `Cần ${EXPRESS_EARLY_CALL_SAND_COST} Cát Thời Gian để đón chuyến tàu kế tiếp ngay lập tức!`,
      trainNumber: exp.trainNumber,
    };
  }
  if (!sim.state.sandboxMode) {
    sim.state.timeSand -= EXPRESS_EARLY_CALL_SAND_COST;
  }

  exp.trainNumber += 1;
  exp.phase = 'docked';
  exp.phaseStartedAt = nowMs;
  exp.phaseEndsAt = nowMs + EXPRESS_STAY_DURATION_MS;
  exp.crates = buildHogwartsExpressCrates(sim.state.level, exp.trainNumber);
  exp.helpRequestsUsedThisTrain = 0;

  sim.audio.playTrainWhistle?.();
  const msg = `Tàu Hogwarts Express Chuyến #${exp.trainNumber} đã về ga Hogsmeade sớm!`;
  sim.onToast?.(msg, '🚂');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg, trainNumber: exp.trainNumber };
}
