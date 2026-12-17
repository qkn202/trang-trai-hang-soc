// Tách tự động từ src/sim/simulation.ts (P0.2 — tách god file theo domain).
// Pattern delegation: hàm nhận `sim` để giữ nguyên state, không đổi hành vi gameplay.


import {
  COMPOST_SHORTAGE_BUYOUT_SICKLE,
  computeEconomicCycleSeconds,
  computeStrategicPlotGrowSeconds,
  FARM_CROPS,
  FARM_GOODS,
  FARM_WORKSHOP_RECIPES,
  formatDurationCompactVi,
  getCatalogItem,
  getCropFamily,
  getCropMasteryTierInfo,
  getFarmItemMeta,
  getSoilTierInfo,
  GOURMET_FEED_CROP_PRIORITY,
  GOURMET_FEED_QTY,
  MINIGAME_CLEAR_REDUCTION_SEC,
  PASTURE_ANIMALS,
  SOIL_TIERS,
  SoilTierMeta,
} from '../data/catalog';
import { HOUSES } from '../data/names';
import {
  computeCropHarvestFarmXp,
  computeGrowGardenTrophyFarmXp,
  isQualifyingGrowGardenTrophyForFarmScore,
} from './farmScoreEngine';
import {
  getDailyProphetYieldBonusQty,
  recordDailyProphetCrossQuestProgress,
} from './dailyProphetEngine';
import {
  CROP_VARIANT_META,
  getActiveGearBuffsAtTile,
  getSizeRankLabelVi,
  initializePlotGrowGardenProfile,
  mergeCropEnvMutations,
  processGrowGardenOnHarvest,
} from './growGardenEngine';
import { ensureHarvestMoonState, getToolAreaRadius } from './harvestMoonEngine';
import { TUTORIAL_STEPS } from '../data/quests';
import { villagersTriggerNearbyCheer } from './simulationVillagers';
import { MagicalAudio } from '../engine/audio';
import {
  BuildReductionResult,
  FarmBarnState,
  FarmCropId,
  FarmGoodId,
  FarmItemId,
  FarmOwlOrder,
  HogsmeadeMarketFairState,
  LanguageQuizState,
  LeaderboardRankChange,
  MarketFairDeal,
  PastureAnimalId,
  PlacedBuilding,
  SoilFertilityTier,
} from '../types/game';
import { getVietnamCalendarKey } from './neighborSocial';
import {
  ActiveQuizChallenge,
  createInitialLanguageQuizState,
  QuizAttemptOutcome,
  recordQuizAttempt,
} from './languageQuizEngine';
import {
  applySeedQuizStreakRainReward,
  getJigsawValleyAuraMultiplier,
  MinigameFarmSpecialtyOutcome,
} from './minigameSynergy';
import { advanceHayDayHarvestDropMeter } from './hayDayFarming';
import { BARN_MAX_CAPACITY, BARN_MIN_CAPACITY, createInitialFarmBarnState } from './simulationData';
export {
  BARN_MAX_CAPACITY,
  BARN_MIN_CAPACITY,
  createCanonFarmOwlOrder,
  createInitialFarmBarnState,
  createInitialGameState,
  createInitialHarvestFeastState,
  createInitialTutorialState,
  formatHarvestFeastRewardVi,
  getItemPriceBounds,
  getLocalDateKey,
  getUpgradeCost,
  MAX_PHOENIX_TALISMANS,
  PHOENIX_FORGE_ELIGIBLE_GOODS,
  PHOENIX_FORGE_GOLD_COST,
  starIncomeMultiplier,
  VALLEY_VILLAGER_PROFILES,
} from './simulationData';
export { FARM_HARVEST_CHEST_XP } from './simulationData';
export type { ValleyVillagerProfile } from './simulationData';
import type { ParkSimulation } from './simulation';

// HPVN: rewarded correct Học Viện Thần Chú answers per VN day
export const QUIZ_DAILY_REWARD_CAP = 30;


export function farmEnsureFarmBarn(sim: ParkSimulation): FarmBarnState {
    if (!sim.state.farmBarn) {
      sim.state.farmBarn = createInitialFarmBarnState();
    }
    return sim.state.farmBarn;
}

export function farmGetBarnTotalUsed(sim: ParkSimulation): number {
    const barn = sim.ensureFarmBarn();
    const cropSum = Object.values(barn.crops).reduce((a, b) => a + (b || 0), 0);
    const goodSum = Object.entries(barn.goods).reduce(
      (a, [key, val]) => (key === 'muggle_plug_kit' ? a : a + (val || 0)),
      0
    );
    return cropSum + goodSum;
}

export function farmGetFarmItemCount(sim: ParkSimulation, itemId: FarmItemId): number {
    const barn = sim.ensureFarmBarn();
    if (itemId in FARM_CROPS) {
      return barn.crops[itemId as FarmCropId] ?? 0;
    }
    return barn.goods[itemId as FarmGoodId] ?? 0;
}

export function farmGetEffectiveBarnCapacity(sim: ParkSimulation): number {
    const barn = sim.ensureFarmBarn();
    const bonus = typeof sim.getHarvestFeastActivePerks === 'function'
      ? sim.getHarvestFeastActivePerks().barnBonusCapacity
      : 0;
    return barn.capacity + bonus;
}

export function farmAddFarmItemToBarn(sim: ParkSimulation, itemId: FarmItemId, qty: number): number {
    if (qty <= 0) return 0;
    const barn = sim.ensureFarmBarn();
    const used = sim.getBarnTotalUsed();
    const space = Math.max(0, farmGetEffectiveBarnCapacity(sim) - used);
    const actual = Math.min(qty, Math.max(1, space)); // Always allow at least 1 if barn just hit cap, or clamp cleanly
    const safeAdd = space <= 0 ? 0 : actual;
    if (safeAdd <= 0) {
      return 0;
    }
    if (itemId in FARM_CROPS) {
      const cid = itemId as FarmCropId;
      barn.crops[cid] = (barn.crops[cid] ?? 0) + safeAdd;
    } else {
      const gid = itemId as FarmGoodId;
      barn.goods[gid] = (barn.goods[gid] ?? 0) + safeAdd;
    }
    return safeAdd;
}

export function farmConsumeFarmItemFromBarn(sim: ParkSimulation, itemId: FarmItemId, qty: number): void {
    const barn = sim.ensureFarmBarn();
    if (itemId in FARM_CROPS) {
      const cid = itemId as FarmCropId;
      barn.crops[cid] = Math.max(0, (barn.crops[cid] ?? 0) - qty);
    } else {
      const gid = itemId as FarmGoodId;
      barn.goods[gid] = Math.max(0, (barn.goods[gid] ?? 0) - qty);
    }
}

export interface BarnUpgradeCostInfo {
  plugCost: number;
  plugsInBarn: number;
  hasPlug: boolean;
  baseGoldCost: number;
  plugShortageBuyout: number;
  effectiveGoldCost: number;
  slotsGain: number;
  maxCapacity: number;
  isMaxed: boolean;
  canAfford: boolean;
}

const BARN_UPGRADE_BRACKETS: ReadonlyArray<{ upTo: number; step: number }> = [
  { upTo: 200, step: 20 },
  { upTo: 500, step: 50 },
  { upTo: 1_500, step: 100 },
  { upTo: 5_000, step: 250 },
  { upTo: 15_000, step: 500 },
  { upTo: BARN_MAX_CAPACITY, step: 1_000 },
];

export function getBarnUpgradeStepAndRank(currentCapacity: number): {
  rank: number;
  slotsGain: number;
  isMaxed: boolean;
} {
  const safeCap = Math.max(BARN_MIN_CAPACITY, Math.floor(Number(currentCapacity) || 60));
  if (safeCap >= BARN_MAX_CAPACITY) {
    return { rank: 93, slotsGain: 0, isMaxed: true };
  }

  let rank = 1;
  let cursor = 60;
  let rawStep = 20;
  for (const bracket of BARN_UPGRADE_BRACKETS) {
    if (safeCap < bracket.upTo) {
      if (safeCap > cursor) {
        rank += Math.floor((safeCap - cursor) / bracket.step);
      }
      rawStep = bracket.step;
      break;
    }
    rank += Math.round((bracket.upTo - cursor) / bracket.step);
    cursor = bracket.upTo;
  }

  const slotsGain = Math.min(rawStep, BARN_MAX_CAPACITY - safeCap);
  return { rank: Math.max(1, rank), slotsGain, isMaxed: false };
}

export function farmGetBarnUpgradeCostInfo(sim: ParkSimulation): BarnUpgradeCostInfo {
  const barn = sim.ensureFarmBarn();
  const { rank, slotsGain, isMaxed } = getBarnUpgradeStepAndRank(barn.capacity);
  const baseGoldCost = isMaxed ? 0 : (160 + rank * 90) * 100;
  const plugCost = isMaxed ? 0 : 1;
  const plugShortageBuyout = isMaxed ? 0 : 12_000;
  const plugsInBarn = Math.max(0, barn.goods.muggle_plug_kit ?? 0);
  const hasPlug = plugsInBarn >= Math.max(1, plugCost);
  const effectiveGoldCost = isMaxed ? 0 : hasPlug ? baseGoldCost : baseGoldCost + plugShortageBuyout;
  const canAfford = !isMaxed && (Boolean(sim.state.sandboxMode) || sim.state.galleons >= effectiveGoldCost);
  return {
    plugCost,
    plugsInBarn,
    hasPlug,
    baseGoldCost,
    plugShortageBuyout,
    effectiveGoldCost,
    slotsGain,
    maxCapacity: BARN_MAX_CAPACITY,
    isMaxed,
    canAfford,
  };
}

export function farmUpgradeFarmBarn(sim: ParkSimulation): { ok: boolean; msg: string } {
    const barn = sim.ensureFarmBarn();
    const costInfo = farmGetBarnUpgradeCostInfo(sim);
    const {
      plugCost,
      plugsInBarn,
      hasPlug,
      baseGoldCost,
      plugShortageBuyout,
      effectiveGoldCost,
      slotsGain,
      isMaxed,
    } = costInfo;

    if (isMaxed || slotsGain <= 0) {
      return {
        ok: false,
        msg: `Kho Nông Sản Hang Sóc đã đạt sức chứa tối đa ${BARN_MAX_CAPACITY.toLocaleString('vi-VN')} ô!`,
      };
    }

    const gainLabel = `+${slotsGain.toLocaleString('vi-VN')} ô`;
    let spentDetail = '';
    if (!sim.state.sandboxMode) {
      if (sim.exchangeInFlight) {
        return { ok: false, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
      }
      if (hasPlug) {
        if (sim.state.galleons < baseGoldCost) {
          return {
            ok: false,
            msg: `Cần ${plugCost} 🔌 Bộ Phích Cắm Muggle & ${baseGoldCost.toLocaleString('vi-VN')} Sickle để nâng cấp Kho Nông Sản (${gainLabel})!`,
          };
        }
        barn.goods.muggle_plug_kit = Math.max(0, plugsInBarn - plugCost);
        sim.state.galleons -= baseGoldCost;
        spentDetail = ` (-${plugCost}🔌, -${baseGoldCost.toLocaleString('vi-VN')} Sickle)`;
      } else {
        if (sim.state.galleons < effectiveGoldCost) {
          return {
            ok: false,
            msg: `Chưa có 🔌 Bộ Phích Cắm Muggle: cần ${effectiveGoldCost.toLocaleString('vi-VN')} Sickle (${baseGoldCost.toLocaleString('vi-VN')} Sickle + ${plugShortageBuyout.toLocaleString('vi-VN')} Sickle bù 1🔌) hoặc chế 1🔌 ở Kho Ông Arthur để nâng (${gainLabel}) với ${baseGoldCost.toLocaleString('vi-VN')} Sickle!`,
          };
        }
        sim.state.galleons -= effectiveGoldCost;
        spentDetail = ` (-${effectiveGoldCost.toLocaleString('vi-VN')} Sickle gồm ${baseGoldCost.toLocaleString('vi-VN')} Sickle + ${plugShortageBuyout.toLocaleString('vi-VN')} Sickle bù 1🔌)`;
      }
    }

    barn.capacity = Math.min(BARN_MAX_CAPACITY, barn.capacity + slotsGain);
    sim.addXp(45);
    sim.audio.playLevelUp();
    const msg = `Kho Nông Sản Hang Sóc đã mở rộng thêm ${gainLabel} lên ${barn.capacity.toLocaleString('vi-VN')} ô chứa${spentDetail} (+45 ⭐)!`;
    sim.onToast?.(msg, '🏡');
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return { ok: true, msg };
}

export function farmSellFarmItemFromBarn(sim: ParkSimulation, itemId: FarmItemId, qty = 1): { ok: boolean; msg: string } {
    const have = sim.getFarmItemCount(itemId);
    const take = Math.min(have, Math.max(1, qty));
    if (take <= 0) {
      return { ok: false, msg: 'Không còn mặt hàng này trong Kho Nông Sản!' };
    }
    const meta = getFarmItemMeta(itemId);
    farmConsumeFarmItemFromBarn(sim, itemId, take);
    const gold = meta.sellValue * take;
    const xp = Math.max(2, Math.round(meta.sellValue * 0.25 * take));
    sim.state.galleons += gold;
    sim.state.finance.shopRevenue += gold;
    sim.addXp(xp);
    sim.audio.playHarvestBubble();
    const msg = `🪙 Đã bán ${take} ${meta.emoji} ${meta.name} thu về +${gold} Sickle & +${xp} ⭐!`;
    sim.onToast?.(msg, meta.emoji);
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return { ok: true, msg };
}

export function farmEnsureLanguageQuiz(sim: ParkSimulation): LanguageQuizState {
    if (!sim.state.languageQuiz) {
      sim.state.languageQuiz = createInitialLanguageQuizState();
    }
    return sim.state.languageQuiz;
}

export function farmGetSeedCount(sim: ParkSimulation, cropId: FarmCropId): number {
    const barn = sim.ensureFarmBarn();
    if (!barn.seeds) barn.seeds = {};
    return Math.max(0, Math.floor(barn.seeds[cropId] ?? 0));
}

/** Hay Day Crop-as-Seed: tổng số lượng có thể gieo = hạt miễn phí (túi hạt) + nông sản đang trữ trong Kho Đỏ. */
export function farmGetPlantableSeedCount(sim: ParkSimulation, cropId: FarmCropId): number {
    return farmGetSeedCount(sim, cropId) + sim.getFarmItemCount(cropId);
}

export function farmAddCropSeeds(sim: ParkSimulation, cropId: FarmCropId, qty: number): number {
    const barn = sim.ensureFarmBarn();
    if (!barn.seeds) barn.seeds = {};
    const add = Math.max(0, Math.floor(qty));
    barn.seeds[cropId] = Math.max(0, (barn.seeds[cropId] ?? 0) + add);
    return barn.seeds[cropId] ?? 0;
}

export function farmBuyCropSeedWithGold(sim: ParkSimulation, 
    cropId: FarmCropId,
    qty = 1
  ): { ok: boolean; msg: string; newSeedCount: number } {
    if (sim.isVisitingNeighbor) {
      return {
        ok: false,
        msg: 'Chế độ Khách Tham Quan — không thể mua hạt giống khi đang thăm bạn bè!',
        newSeedCount: sim.getSeedCount(cropId),
      };
    }
    const crop = FARM_CROPS[cropId];
    if (!sim.state.sandboxMode && sim.state.level < crop.unlockLevel) {
      return {
        ok: false,
        msg: `${crop.emoji} ${crop.name} mở khóa ở Cấp ${crop.unlockLevel}!`,
        newSeedCount: sim.getSeedCount(cropId),
      };
    }
    const count = Math.max(1, Math.min(20, Math.floor(qty)));
    const totalCost = sim.state.sandboxMode ? 0 : crop.seedCost * count;
    if (!sim.state.sandboxMode && sim.exchangeInFlight && totalCost > 0) {
      return {
        ok: false,
        msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!',
        newSeedCount: sim.getSeedCount(cropId),
      };
    }
    if (!sim.state.sandboxMode && sim.state.galleons < totalCost) {
      return {
        ok: false,
        msg: `Cần ${totalCost.toLocaleString('vi-VN')} Sickle để mua ${count} hạt ${crop.name} — hãy niệm Thần Chú Đa Ngữ (0 Sickle) để nhận ngay 1–2 hạt miễn phí!`,
        newSeedCount: sim.getSeedCount(cropId),
      };
    }

    if (totalCost > 0) {
      sim.state.galleons -= totalCost;
      sim.state.finance.constructionSpent += totalCost;
    }
    const newSeedCount = sim.addCropSeeds(cropId, count);
    sim.audio.playHarvestBubble();
    sim.advanceTutorialStep('seed_quiz_or_buy');
    const msg = `🪙 Đã mua ${count} hạt giống ${crop.emoji} ${crop.name} (-${totalCost.toLocaleString('vi-VN')} Sickle • Túi có: ${newSeedCount} hạt)!`;
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return { ok: true, msg, newSeedCount };
}

export function farmCompleteSeedLanguageQuizAttempt(sim: ParkSimulation, 
    cropId: FarmCropId,
    challenge: ActiveQuizChallenge,
    correct: boolean
  ): QuizAttemptOutcome & {
    newSeedCount: number;
    cropName: string;
    specialtyReward?: MinigameFarmSpecialtyOutcome;
    streakShieldConsumed?: boolean;
  } {
    const quiz = sim.ensureLanguageQuiz();
    const crop = FARM_CROPS[cropId];
    // HPVN: at most QUIZ_DAILY_REWARD_CAP rewarded correct answers per VN day, then practice only
    const dayKey = getVietnamCalendarKey();
    if (sim.state.quizRewardDaily?.dayKey !== dayKey) sim.state.quizRewardDaily = { dayKey, count: 0 };
    const daily = sim.state.quizRewardDaily;
    const rewarded = daily.count < QUIZ_DAILY_REWARD_CAP;
    const langProfile = quiz.profiles[challenge.lang];
    const prevStreakBefore = langProfile?.streak ?? 0;
    const outcome = recordQuizAttempt(quiz, challenge, correct, rewarded);
    let streakShieldConsumed = false;
    if (!correct && prevStreakBefore > 0 && langProfile && (sim.state.quizStreakShields ?? 0) > 0) {
      sim.state.quizStreakShields = Math.max(0, Math.floor(sim.state.quizStreakShields ?? 0) - 1);
      langProfile.streak = prevStreakBefore;
      outcome.newStreak = prevStreakBefore;
      streakShieldConsumed = true;
    }
    if (correct && rewarded) daily.count += 1;
    let newSeedCount = sim.getSeedCount(cropId);
    if (outcome.seedsAwarded > 0) {
      newSeedCount = sim.addCropSeeds(cropId, outcome.seedsAwarded);
    }
    if (outcome.xpAwarded > 0) {
      sim.addXp(outcome.xpAwarded);
    }

    let phoenixTalismanAwarded = 0;
    let buildReduction: BuildReductionResult | undefined;
    let specialtyReward: MinigameFarmSpecialtyOutcome | undefined;
    const leaderboardRankUp: LeaderboardRankChange | undefined = undefined;
    let talismanProgress = Math.max(0, Math.min(7, Math.floor(sim.state.quizTalismanProgress ?? 0)));
    if (correct && rewarded) {
      const nextProg = talismanProgress + 1;
      if (nextProg >= 8) {
        talismanProgress = 0;
        sim.state.quizTalismanProgress = 0;
        phoenixTalismanAwarded = sim.grantPhoenixTalisman(1);
      } else {
        talismanProgress = nextProg;
        sim.state.quizTalismanProgress = nextProg;
      }
      const quizReduceSec = MINIGAME_CLEAR_REDUCTION_SEC;
      buildReduction = sim.applyConstructionReductionFromGameplay(
        quizReduceSec,
        'Học Viện Thần Chú'
      );
      specialtyReward = applySeedQuizStreakRainReward(sim, outcome.newStreak);
      sim.addHarvestFeastPoints(challenge.tier === 'advanced' ? 12 : 9);
      if (outcome.tierAutoPromoted || phoenixTalismanAwarded > 0) {
        sim.audio.playLevelUp();
      } else {
        sim.audio.playMatchPop(outcome.seedsAwarded);
      }
      sim.advanceTutorialStep('seed_quiz_or_buy');
      sim.checkAndToastAchievements?.();
    } else {
      sim.audio.playClick();
    }
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ...outcome,
      capReached: daily.count >= QUIZ_DAILY_REWARD_CAP,
      phoenixTalismanAwarded,
      talismanProgress,
      buildReduction,
      specialtyReward,
      streakShieldConsumed,
      leaderboardRankUp,
      newSeedCount,
      cropName: crop.name,
    };
}

export function farmPlantCropOnPlot(sim: ParkSimulation, 
    uid: string,
    cropId: FarmCropId
  ): { ok: boolean; needSeedAcquire?: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể gieo hạt trên ruộng của bạn bè!' };
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b) return { ok: false, msg: 'Không tìm thấy thửa đất canh tác!' };
    const item = getCatalogItem(b.itemId);
    if (!item?.isFarmlandPlot) return { ok: false, msg: 'Công trình này không phải thửa đất canh tác!' };
    if (b.cropId) {
      return { ok: false, msg: 'Thửa đất đã có hạt giống đang mọc!' };
    }

    const crop = FARM_CROPS[cropId];
    if (!sim.state.sandboxMode && sim.state.level < crop.unlockLevel) {
      return { ok: false, msg: `${crop.emoji} ${crop.name} mở khóa ở Cấp ${crop.unlockLevel}!` };
    }

    const barn = sim.ensureFarmBarn();
    if (!barn.seeds) barn.seeds = {};
    const haveSeeds = sim.getSeedCount(cropId);
    const haveBarnCrops = sim.getFarmItemCount(cropId);
    if (!sim.state.sandboxMode && haveSeeds <= 0 && haveBarnCrops <= 0) {
      return {
        ok: false,
        needSeedAcquire: true,
        msg: `Hết giống ${crop.emoji} ${crop.name} trong cả Túi Hạt & Kho Đỏ — hãy mua giống (${crop.seedCost.toLocaleString('vi-VN')} Sickle), săn trên Nhật Báo Tiên Tri hoặc Niệm Thần Chú Đa Ngữ (0 Sickle)!`,
      };
    }

    let plantedFromBarn = false;
    if (!sim.state.sandboxMode) {
      if (haveSeeds > 0) {
        barn.seeds[cropId] = Math.max(0, haveSeeds - 1);
      } else {
        sim.consumeFarmItemFromBarn(cropId, 1);
        plantedFromBarn = true;
      }
    }
    const leftSeeds = farmGetPlantableSeedCount(sim, cropId);

    const now = Date.now();
    const soilKey = `${b.gx},${b.gy}`;
    const prevSoil = sim.state.plotSoilState?.[soilKey];
    const fatigueStep = Math.max(b.harvestCycleCount ?? 0, prevSoil?.fatigueStep ?? 0);
    const curFamily = getCropFamily(cropId);
    const rotatedFamily = Boolean(prevSoil && prevSoil.lastFamily !== curFamily);
    const masteryHarvests = sim.state.cropMastery?.[cropId] ?? 0;
    const strat = computeStrategicPlotGrowSeconds(
      fatigueStep,
      rotatedFamily,
      masteryHarvests,
      crop.growSec
    );
    const seasonCropMult =
      typeof sim.getSeasonCropSpeedMult === 'function' ? sim.getSeasonCropSpeedMult(cropId) : 1.0;
    const gearBuffs = getActiveGearBuffsAtTile(sim, b.gx, b.gy, now);
    const effectiveGrowSec = Math.max(60, Math.round(strat.growSec * seasonCropMult * gearBuffs.speedMult));
    const growMs = sim.state.sandboxMode ? 4000 : effectiveGrowSec * 1000;
    const curWeather = sim.getCurrentWeather(now);
    const autoRainOrHelper =
      curWeather.kind === 'rain' ||
      gearBuffs.hasSprinkler ||
      Boolean(barn.farmHelperEndsAt && barn.farmHelperEndsAt > now);
    const finalGrowMs = autoRainOrHelper
      ? Math.max(1000, growMs - Math.max(3000, Math.round(growMs * 0.3)))
      : growMs;
    b.cropId = cropId;
    b.lastPlantedCropId = cropId;
    barn.lastPlantedCropId = cropId;
    b.cropPlantedAt = now;
    b.cropReadyAt = now + finalGrowMs;
    b.cropWateredBoost = autoRainOrHelper;
    b.cropRotatedBonus = strat.isRotatedBonus;
    b.cropBatchIndex = 0;
    b.readyBubbles = 0;
    b.storedSickle = 0;
    b.storedXp = 0;
    initializePlotGrowGardenProfile(sim, b, cropId, now);

    sim.audio.playPlace();
    sim.onBuildingTactile?.(b.uid);
    const plantTileKey = `${b.gx},${b.gy}`;
    const lastPlantQuestAt = sim.plantPlotQuestAt.get(plantTileKey) ?? 0;
    if (now - lastPlantQuestAt >= 45_000) {
      sim.plantPlotQuestAt.set(plantTileKey, now);
      sim.recordQuestProgress('plant_crops', cropId, 1);
    }
    const rotNote = strat.isRotatedBonus ? ' • 🍀 Luân Canh Vàng!' : '';
    const rainNote =
      curWeather.kind === 'rain'
        ? ' • 🌧️ Mưa tưới −30%!'
        : autoRainOrHelper
          ? ' • 🧙 Phụ tá tưới −30%!'
          : '';
    sim.spawnFloatingText(
      b.gx + item.width * 0.5,
      b.gy + item.height * 0.5,
      `🌱 Gieo ${crop.emoji} ${crop.name}${strat.isRotatedBonus ? ' (Luân Canh ×2!)' : ` (còn ${leftSeeds} hạt)`}!`,
      '#86efac'
    );
    sim.advanceTutorialStep('sow_and_merge_plot');
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ok: true,
      msg: plantedFromBarn
        ? `🌾 Đã nhân giống 1 ${crop.emoji} ${crop.name} từ Kho Đỏ (trồng 1 thu 2 • còn ${leftSeeds} giống • ${formatDurationCompactVi(Math.round(finalGrowMs / 1000))} chín${rotNote}${rainNote})!`
        : `🌱 Đã gieo 1 hạt ${crop.emoji} ${crop.name} (còn ${leftSeeds} giống • ${formatDurationCompactVi(Math.round(finalGrowMs / 1000))} chín${rotNote}${rainNote})!`,
    };
}

export function farmWaterCropPlot(sim: ParkSimulation, uid: string): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return sim.helpVisitedNeighborBuilding(uid);
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b || !b.cropId || !b.cropReadyAt) {
      return { ok: false, msg: 'Thửa ruộng chưa gieo hạt giống!' };
    }
    const now = Date.now();
    if (now >= b.cropReadyAt) {
      return { ok: false, msg: 'Nông sản đã chín vàng — hãy bấm Liềm Vàng để gặt ngay!' };
    }
    if (b.cropWateredBoost) {
      return { ok: false, msg: 'Luống cây này đã được tưới đẫm nước mát rồi!' };
    }
    const hm = ensureHarvestMoonState(sim);
    const canTier = hm.toolTiers.watering_can;
    const waterRatio = canTier >= 6 ? 0.35 : 0.3;
    const leftMs = b.cropReadyAt - now;
    const savedMs = Math.max(3000, Math.round(leftMs * waterRatio));
    b.cropReadyAt = Math.max(now + 1000, b.cropReadyAt - savedMs);
    b.cropWateredBoost = true;
    b.cropMutations = mergeCropEnvMutations(b.cropMutations ?? [], 'wet');
    if (canTier === 5) {
      hm.cursedToolUses.watering_can = (hm.cursedToolUses.watering_can ?? 0) + 1;
    }
    // Harvest Moon Upgraded Watering Can splashes neighboring growing plots in its tier footprint!
    const area = getToolAreaRadius(canTier);
    let splashCount = 0;
    if (area.dx > 0 || area.dy > 0) {
      const spanX = Math.max(2, area.dx * 2);
      const spanY = Math.max(2, area.dy * 2);
      for (const nb of sim.state.buildings) {
        if (nb.uid === b.uid || !nb.cropId || !nb.cropReadyAt || nb.cropWateredBoost || now >= nb.cropReadyAt) continue;
        if (Math.abs(nb.gx - b.gx) <= spanX && Math.abs(nb.gy - b.gy) <= spanY) {
          const nLeft = nb.cropReadyAt - now;
          nb.cropReadyAt = Math.max(now + 1000, nb.cropReadyAt - Math.max(3000, Math.round(nLeft * waterRatio)));
          nb.cropWateredBoost = true;
          nb.cropMutations = mergeCropEnvMutations(nb.cropMutations ?? [], 'wet');
          splashCount++;
        }
      }
    }
    // [P1-A6] Prevent 0-second plant -> water -> bulldoze Farm Score / XP / Multitask spam per tile (60s cooldown)
    const tileKey = `${b.gx},${b.gy}`;
    const lastWaterReward = sim.waterPlotFarmXpAt.get(tileKey) ?? 0;
    const grantWaterReward = now - lastWaterReward >= 60_000;
    if (grantWaterReward) {
      sim.waterPlotFarmXpAt.set(tileKey, now);
      sim.addXp(4);
      sim.recordMultitaskProgress?.('water_crop', 1, now);
      sim.recordFarmScoreAction('water_crop', { nowMs: now });
      sim.recordQuestProgress('water_crops', b.cropId, 1);
    }
    if (typeof sim.audio.playWaterSplash === 'function') {
      sim.audio.playWaterSplash();
    } else {
      sim.audio.playSpell();
    }
    sim.onBuildingTactile?.(b.uid);
    sim.spawnFloatingText(b.gx + 1, b.gy + 1, '💧 Aguamenti! Chín nhanh +30%!', '#38bdf8');
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return { ok: true, msg: '💧 Đã tưới nước suối mát — cây lớn nhanh hơn 30% (+4 ⭐)!' };
}

export function farmHarvestCropPlot(sim: ParkSimulation, uid: string): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể thu hoạch nông sản của bạn bè!' };
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b || !b.cropId || !b.cropReadyAt) {
      return { ok: false, msg: 'Thửa ruộng đang trống — hãy chọn hạt giống để gieo nhé!' };
    }
    const now = Date.now();
    if (now < b.cropReadyAt) {
      const left = Math.ceil((b.cropReadyAt - now) / 1000);
      return { ok: false, msg: `Cây đang lớn xanh tốt (${left}s nữa chín)!` };
    }
    if (b.cropFavoriteLock) {
      return {
        ok: false,
        msg: '🔒 Luống cây này đang Khóa Yêu Thích để nuôi thêm đột biến — hãy mở khóa trước khi gặt!',
      };
    }

    const item = getCatalogItem(b.itemId);
    const crop = FARM_CROPS[b.cropId];
    const soilTier = farmGetPlotEffectiveSoilTier(sim, b);
    const soilMeta = getSoilTierInfo(soilTier);
    const isGoldenRotation = Boolean(b.cropRotatedBonus);
    const wasCompost = Boolean(b.cropCompostBoost);
    const curWeather = sim.getCurrentWeather(now);
    const curFest = sim.getActiveFestival();
    const isWinterBonusCrop =
      curWeather.kind === 'snow' &&
      (crop.id.startsWith('yule_') ||
        crop.id.startsWith('vn_') ||
        crop.id === 'crisp_cabbage' ||
        crop.id === 'burrow_potato' ||
        crop.id === 'honey_carrot');
    const isFogBonusCrop =
      curWeather.kind === 'fog' &&
      (crop.id === 'glow_mushroom' ||
        crop.id === 'moonlight_flower' ||
        crop.id === 'baby_mandrake' ||
        crop.id === 'dried_lavender' ||
        crop.id === 'dew_blueberry');
    const isFestCropBonus =
      (curFest === 'mid_autumn' && Boolean(crop.isFlowerCrop)) ||
      (curFest === 'halloween' && (crop.id === 'garden_pumpkin' || crop.id === 'glow_mushroom'));
    const weatherYieldBonus = (isWinterBonusCrop || isFogBonusCrop ? 1 : 0) + (isFestCropBonus ? 1 : 0);
    const baseYield = crop.yieldQty + (b.stars >= 3 ? 1 : 0) + soilMeta.yieldBonus;
    const rawYieldQty =
      (isGoldenRotation ? baseYield * 2 : baseYield) +
      (wasCompost ? 2 : 0) +
      (isGoldenRotation ? soilMeta.extraRotateYield : 0) +
      weatherYieldBonus;
    const yieldQty = rawYieldQty + getDailyProphetYieldBonusQty(sim, crop.id, rawYieldQty, now);
    const added = sim.addFarmItemToBarn(crop.id, yieldQty);
    // HPVN: any overflow beyond remaining Kho space sells at normal sell value so partial-space harvests never lose items
    const overflowQty = Math.max(0, yieldQty - added);
    const soldDirect = overflowQty > 0 ? getFarmItemMeta(crop.id).sellValue * overflowQty : 0;

    const prevMastery = sim.state.cropMastery?.[crop.id] ?? 0;
    const nextMastery = prevMastery + 1;
    sim.state.cropMastery = {
      ...(sim.state.cropMastery ?? {}),
      [crop.id]: nextMastery,
    };
    const masteryBefore = getCropMasteryTierInfo(prevMastery);
    const masteryAfter = getCropMasteryTierInfo(nextMastery);
    const weatherGoldMult =
      (curWeather.isRainbow ? 1.15 : 1.0) * (curFest === 'lunar_tet' ? 1.15 : 1.0);
    const valleyAuraMult = getJigsawValleyAuraMultiplier(sim.state);
    const feastSickleMult =
      typeof sim.getHarvestFeastActivePerks === 'function'
        ? sim.getHarvestFeastActivePerks().harvestOrderSickleMult
        : 1.0;
    const gold = Math.round(
      crop.sellValue *
        masteryBefore.valueMult *
        soilMeta.harvestGoldXpMult *
        weatherGoldMult *
        valleyAuraMult *
        feastSickleMult
    );
    const xp = Math.round(
      (crop.xp + (isGoldenRotation ? 4 : 0) + (wasCompost ? 8 : 0)) * soilMeta.harvestGoldXpMult
    );
    if (curWeather.isRainbow && ((nextMastery + b.gx + b.gy) % 4 === 0)) {
      sim.state.morningDewPhials = Math.min(99, (sim.state.morningDewPhials ?? 0) + 1);
      sim.onToast?.('🌈 Cầu Vồng Sau Mưa kết tinh +1 🧪 Bình Sương Mai trên luống cây!', '🧪');
    }

    // Persist soil rotation, permanent soil fertility tier & anti-bulldoze-exploit fatigue by tile coordinate!
    const soilKey = `${b.gx},${b.gy}`;
    const prevSoil = sim.state.plotSoilState?.[soilKey];
    const prevFatigue = Math.max(b.harvestCycleCount ?? 0, prevSoil?.fatigueStep ?? 0);
    const nextFatigue = wasCompost
      ? 0
      : isGoldenRotation && soilMeta.rejuvenateOnRotate
        ? Math.max(0, prevFatigue - 1)
        : isGoldenRotation
          ? Math.max(1, prevFatigue)
          : prevFatigue + 1;
    b.soilTier = soilTier;
    sim.state.plotSoilState = {
      ...(sim.state.plotSoilState ?? {}),
      [soilKey]: {
        lastFamily: getCropFamily(crop.id),
        fatigueStep: nextFatigue,
        ...(soilTier > 1 ? { soilTier } : {}),
        updatedAt: now,
      },
    };

    // Grow a Garden Trophy Harvest (Weight kg + 2-Channel Mutations) & Multi-Harvest Regrowth!
    const ggHarvest = processGrowGardenOnHarvest(sim, b, crop.id, now);
    const hmTool = ensureHarvestMoonState(sim);
    if (hmTool.toolTiers.sickle === 5) {
      hmTool.cursedToolUses.sickle = (hmTool.cursedToolUses.sickle ?? 0) + 1;
    }

    // Clear plot ONLY if not regrowing a Multi-Harvest batch!
    b.harvestCycleCount = nextFatigue;
    if (!ggHarvest.regrewMultiHarvest) {
      b.cropId = undefined;
      b.cropPlantedAt = undefined;
      b.cropReadyAt = undefined;
      b.cropWateredBoost = false;
      b.cropRotatedBonus = false;
      b.cropCompostBoost = false;
    } else {
      b.cropRotatedBonus = false;
      b.cropCompostBoost = false;
    }
    b.readyBubbles = 0;
    b.storedSickle = 0;
    b.storedXp = 0;

    if (ggHarvest.trophy && !sim.batchOperationActive) {
      const tr = ggHarvest.trophy;
      const vLabel = tr.variant !== 'normal' ? ` · ${CROP_VARIANT_META[tr.variant].labelVi}` : '';
      const sLabel = tr.sizeRank !== 'normal' ? ` [${getSizeRankLabelVi(tr.sizeRank)}]` : '';
      const batchNote = ggHarvest.regrewMultiHarvest && ggHarvest.batchLabelVi ? ` · Cây tự đâm chồi ${ggHarvest.batchLabelVi}!` : '';
      sim.onToast?.(
        `🌟 Thu hoạch Nông Sản Quý: ${crop.name} (${tr.weightKg.toFixed(2)} kg${sLabel}${vLabel}) — định giá ${tr.sellValue.toLocaleString('vi-VN')} Sickle trong Tủ Quý${batchNote}`,
        '🌟'
      );
    }

    sim.state.galleons += gold;
    sim.state.finance.harvestRevenue += gold;
    sim.state.stats.totalSickleHarvested += gold;
    const nextFarmHarvests = (sim.state.stats.farmHarvestsCount ?? 0) + 1;
    sim.state.stats.farmHarvestsCount = nextFarmHarvests;
    if (nextFarmHarvests % 10 === 0 && (sim.state.quizStreakShields ?? 0) < 3) {
      sim.state.quizStreakShields = Math.min(3, Math.max(0, Math.floor(sim.state.quizStreakShields ?? 0)) + 1);
      if (!sim.batchOperationActive) {
        sim.onToast?.(
          `🛡️ Thu hoạch mốc ${nextFarmHarvests} vụ: Nhận +1 Khiên Chuỗi Học Viện Ngoại Ngữ (${sim.state.quizStreakShields}/3)!`,
          '🛡️'
        );
      }
    }
    sim.addXp(xp);
    sim.addHarvestFeastPoints(crop.isFlowerCrop ? 7 : 5);
    sim.recordQuestProgress('harvest_galleons', undefined, gold);
    sim.recordQuestProgress('harvest_crops', crop.id, 1);
    villagersTriggerNearbyCheer(sim, b.gx + 0.5, b.gy + 0.5, 8.5, 2.0, 2);
    if (masteryAfter.tier > masteryBefore.tier) {
      sim.onToast?.(
        `🌾 Thông Thạo ${crop.emoji} ${crop.name} thăng Bậc ${masteryAfter.labelRom} (Giá bán ×${masteryAfter.valueMult.toFixed(2)})!`,
        '🏅'
      );
    }
    sim.checkAndToastAchievements?.();

    sim.audio.playHarvestBubble();
    const cx = b.gx + (item ? item.width * 0.5 : 1);
    const cy = b.gy + (item ? item.height * 0.5 : 1);
    advanceHayDayHarvestDropMeter(sim, 1, cx, cy);
    sim.recordWeeklyDerbyProgress('harvest_crop', 1, now);
    sim.recordMultitaskProgress?.('harvest_crop', 1, now);
    recordDailyProphetCrossQuestProgress(sim, 'farm_harvest', 1, now);
    sim.recordFarmScoreAction('harvest_crop', {
      pointsOverride: computeCropHarvestFarmXp(crop.growSec, Boolean(crop.isFlowerCrop)),
      labelOverrideVi: `Thu hoạch ${crop.name}`,
      nowMs: now,
    });
    if (
      ggHarvest.trophy &&
      isQualifyingGrowGardenTrophyForFarmScore({
        sizeRank: ggHarvest.trophy.sizeRank,
        variant: ggHarvest.trophy.variant,
        mutations: ggHarvest.trophy.mutations,
      })
    ) {
      const tr = ggHarvest.trophy;
      sim.recordFarmScoreAction('grow_garden_trophy', {
        pointsOverride: computeGrowGardenTrophyFarmXp({
          sizeRank: tr.sizeRank,
          variant: tr.variant,
          mutationCount: tr.mutations.length,
        }),
        labelOverrideVi: `Trái Quý: ${crop.name} (${tr.weightKg.toFixed(1)} kg)`,
        nowMs: now,
      });
    }
    sim.onRewardFly?.('galleons', gold, cx, cy);
    sim.spawnFloatingText(
      cx,
      cy,
      added > 0
        ? `🌾 +${added} ${crop.emoji}  +${gold} 🪙  +${xp} ⭐`
        : `🏡 Kho đầy! Bán thẳng +${gold + soldDirect} 🪙  +${xp} ⭐`,
      '#fde047'
    );
    if (soldDirect > 0) {
      sim.state.galleons += soldDirect;
      sim.state.finance.shopRevenue += soldDirect;
    }
    sim.advanceTutorialStep('harvest_wheat');
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ok: true,
      msg:
        added > 0
          ? `🌾 Đã gặt +${added} ${crop.emoji} ${crop.name} cất vào Kho Nông Sản (+${gold} Sickle, +${xp} ⭐)!`
          : `🏡 Kho Nông Sản đã đầy — bán trực tiếp thu +${gold + soldDirect} Sickle!`,
    };
}

export function farmStockAnimalOnPasture(sim: ParkSimulation, 
    uid: string,
    animalId: PastureAnimalId
  ): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể thả thú trên đồng cỏ bạn bè!' };
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b) return { ok: false, msg: 'Không tìm thấy ô Đồng Cỏ Chăn Thả!' };
    const item = getCatalogItem(b.itemId);
    if (!item?.isAnimalPasturePlot) {
      return { ok: false, msg: 'Công trình này không phải Đồng Cỏ Chăn Thả!' };
    }
    if (b.pastureAnimalId) {
      const cur = PASTURE_ANIMALS[b.pastureAnimalId];
      return {
        ok: false,
        msg: `Ô đồng cỏ này đang nuôi ${cur?.emoji ?? '🐾'} ${cur?.name ?? 'vật nuôi'} rồi!`,
      };
    }

    const animal = PASTURE_ANIMALS[animalId];
    if (!animal) return { ok: false, msg: 'Loài thú không hợp lệ!' };
    if (!sim.state.sandboxMode && sim.state.level < animal.unlockLevel) {
      return {
        ok: false,
        msg: `${animal.emoji} ${animal.name} mở khóa ở Cấp ${animal.unlockLevel}!`,
      };
    }
    const isMollyTutorialHenSubsidy = Boolean(
      !sim.state.sandboxMode &&
        animalId === 'burrow_hen' &&
        sim.state.tutorial?.active &&
        !sim.state.tutorial.skipped &&
        !sim.state.tutorial.completedAt &&
        TUTORIAL_STEPS[sim.state.tutorial.stepIndex]?.id === 'pasture_harvest_and_stock' &&
        sim.state.galleons < animal.cost
    );
    if (!sim.state.sandboxMode && !isMollyTutorialHenSubsidy && sim.exchangeInFlight && animal.cost > 0) {
      return { ok: false, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
    }
    if (!sim.state.sandboxMode && !isMollyTutorialHenSubsidy && sim.state.galleons < animal.cost) {
      return {
        ok: false,
        msg: `Cần ${animal.cost.toLocaleString('vi-VN')} 🪙 Sickle để thả ${animal.emoji} ${animal.name} vào đồng cỏ!`,
      };
    }

    if (!sim.state.sandboxMode && !isMollyTutorialHenSubsidy) {
      sim.state.galleons -= animal.cost;
    }

    const now = Date.now();
    const effectiveCycleSec = computeEconomicCycleSeconds(b.harvestCycleCount ?? 0, animal.cycleSec);
    const cycleMs = sim.state.sandboxMode ? 5000 : effectiveCycleSec * 1000;
    b.pastureAnimalId = animalId;
    b.pastureStockedAt = now;
    b.pastureReadyAt = now + cycleMs;
    b.pasturePaidSickle = sim.state.sandboxMode || isMollyTutorialHenSubsidy ? 0 : animal.cost;
    b.pastureFedBoost = false;
    b.readyBubbles = 0;
    b.storedSickle = 0;
    b.storedXp = 0;

    sim.audio.playPlace();
    sim.onBuildingTactile?.(b.uid);
    sim.spawnFloatingText(
      b.gx + item.width * 0.5,
      b.gy + item.height * 0.5,
      `🐾 Thả ${animal.emoji} ${animal.name}!`,
      '#86efac'
    );
    sim.advanceTutorialStep('pasture_harvest_and_stock');
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ok: true,
      msg: `🐾 Đã thả ${animal.emoji} ${animal.name} vào Đồng Cỏ Chăn Thả (${formatDurationCompactVi(effectiveCycleSec)}/mẻ)!`,
    };
}

export function farmFeedAnimalPasture(sim: ParkSimulation, uid: string): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return sim.helpVisitedNeighborBuilding(uid);
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b || !b.pastureAnimalId || !b.pastureReadyAt) {
      return { ok: false, msg: 'Đồng cỏ đang trống — hãy chọn thú để thả vào nhé!' };
    }
    const now = Date.now();
    if (now >= b.pastureReadyAt) {
      return { ok: false, msg: 'Sản vật đồng cỏ đã sẵn sàng — hãy bấm thu hoạch ngay!' };
    }
    if (b.pastureFedBoost) {
      return { ok: false, msg: 'Đàn thú trên đồng cỏ này đã được cho ăn no nê rồi!' };
    }
    const leftMs = b.pastureReadyAt - now;
    const savedMs = Math.max(3000, Math.round(leftMs * 0.35));
    b.pastureReadyAt = Math.max(now + 1000, b.pastureReadyAt - savedMs);
    b.pastureFedBoost = true;
    // [P0-3] Prevent 0-second Stock -> Feed -> Clear spam (15-min per-plot/per-tile reward cooldown; not reset on clear)
    const PASTURE_FEED_REWARD_COOLDOWN_MS = 15 * 60_000;
    const posKey = `pos:${b.gx},${b.gy}`;
    const lastByUid = sim.pastureFeedRewardAt.get(b.uid) ?? 0;
    const lastByPos = sim.pastureFeedRewardAt.get(posKey) ?? 0;
    const grantFeedReward = now - Math.max(lastByUid, lastByPos) >= PASTURE_FEED_REWARD_COOLDOWN_MS;
    if (grantFeedReward) {
      sim.pastureFeedRewardAt.set(b.uid, now);
      sim.pastureFeedRewardAt.set(posKey, now);
      sim.addXp(5);
      sim.recordQuestProgress('feed_creatures', undefined, 1);
      sim.recordMultitaskProgress?.('pasture_feed', 1, now);
      sim.recordFarmScoreAction('pasture_feed', { nowMs: now });
    }
    sim.audio.playSpell();
    sim.onBuildingTactile?.(b.uid);
    sim.spawnFloatingText(b.gx + 1, b.gy + 1, '🌾 Cỏ Mật! Nhanh +35%!', '#86efac');
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ok: true,
      msg: grantFeedReward
        ? '🌾 Đã cho đàn thú ăn cỏ ba lá mật — thu hoạch nhanh hơn 35% (+5 ⭐)!'
        : '🌾 Đã cho đàn thú ăn cỏ ba lá mật — thu hoạch nhanh hơn 35%!',
    };
}

export function farmHarvestAnimalPasture(sim: ParkSimulation, uid: string): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể thu hoạch đồng cỏ của bạn bè!' };
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b || !b.pastureAnimalId || !b.pastureReadyAt) {
      return { ok: false, msg: 'Đồng cỏ đang trống — hãy chọn thú để thả vào nhé!' };
    }
    const now = Date.now();
    if (now < b.pastureReadyAt) {
      const left = Math.ceil((b.pastureReadyAt - now) / 1000);
      return { ok: false, msg: `Đàn thú đang thong thả gặm cỏ (${left}s nữa thu hoạch)!` };
    }

    const item = getCatalogItem(b.itemId);
    const animal = PASTURE_ANIMALS[b.pastureAnimalId];
    const goodMeta = FARM_GOODS[animal.goodId];
    const wasGourmet = Boolean(b.pastureGourmetBoost);
    const baseYield = animal.yieldQty + (b.stars >= 3 ? 1 : 0);
    const yieldQty = wasGourmet ? baseYield * 2 : baseYield;
    const added = sim.addFarmItemToBarn(animal.goodId, yieldQty);
    // HPVN: any overflow beyond remaining Kho space sells at normal sell value so partial-space harvests never lose items
    const overflowQty = Math.max(0, yieldQty - added);
    const soldDirect = overflowQty > 0 ? getFarmItemMeta(animal.goodId).sellValue * overflowQty : 0;
    const curWeatherP = sim.getCurrentWeather(now);
    const pastureGoldMult = (curWeatherP.kind === 'sunny' ? 1.1 : 1.0) * getJigsawValleyAuraMultiplier(sim.state);
    const pastureXpMult = curWeatherP.kind === 'cloudy' ? 1.1 : 1.0;
    const gold = Math.round((wasGourmet ? animal.sellValue * 1.5 : animal.sellValue) * pastureGoldMult);
    const xp = Math.round((wasGourmet ? animal.xp * 1.5 : animal.xp) * pastureXpMult);
    const compostGain = wasGourmet ? 2 : 1;
    sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + compostGain);

    // Automatically restart the next grazing cycle so the animal stays happily on the pasture!
    b.harvestCycleCount = (b.harvestCycleCount ?? 0) + 1;
    const nextCycleSec = computeEconomicCycleSeconds(b.harvestCycleCount, animal.cycleSec);
    const nextCycleMs = sim.state.sandboxMode ? 5000 : nextCycleSec * 1000;
    b.pastureStockedAt = now;
    b.pastureReadyAt = now + nextCycleMs;
    b.pastureFedBoost = false;
    b.pastureGourmetBoost = false;
    b.readyBubbles = 0;
    b.storedSickle = 0;
    b.storedXp = 0;

    sim.state.galleons += gold;
    sim.state.finance.harvestRevenue += gold;
    sim.state.stats.totalSickleHarvested += gold;
    const nextFarmHarvests = (sim.state.stats.farmHarvestsCount ?? 0) + 1;
    sim.state.stats.farmHarvestsCount = nextFarmHarvests;
    if (nextFarmHarvests % 10 === 0 && (sim.state.quizStreakShields ?? 0) < 3) {
      sim.state.quizStreakShields = Math.min(3, Math.max(0, Math.floor(sim.state.quizStreakShields ?? 0)) + 1);
      if (!sim.batchOperationActive) {
        sim.onToast?.(
          `🛡️ Thu hoạch mốc ${nextFarmHarvests} vụ: Nhận +1 Khiên Chuỗi Học Viện Ngoại Ngữ (${sim.state.quizStreakShields}/3)!`,
          '🛡️'
        );
      }
    }
    sim.addXp(xp);
    sim.addHarvestFeastPoints(6);
    sim.recordQuestProgress('harvest_galleons', undefined, gold);
    sim.recordQuestProgress('harvest_pastures', animal.id, 1);
    sim.checkAndToastAchievements?.();

    sim.audio.playHarvestBubble();
    const cx = b.gx + (item ? item.width * 0.5 : 1);
    const cy = b.gy + (item ? item.height * 0.5 : 1);
    advanceHayDayHarvestDropMeter(sim, 1, cx, cy);
    sim.recordWeeklyDerbyProgress('pasture_harvest', 1, now);
    recordDailyProphetCrossQuestProgress(sim, 'farm_pasture', 1, now);
    sim.recordFarmScoreAction('pasture_harvest', {
      labelOverrideVi: `Thu hoạch ${animal.name}`,
      nowMs: now,
    });
    sim.onRewardFly?.('galleons', gold, cx, cy);
    sim.spawnFloatingText(
      cx,
      cy,
      added > 0
        ? `🐾 +${added} ${goodMeta.emoji}  +${gold} 🪙  +${xp} ⭐`
        : `🏡 Kho đầy! Bán thẳng +${gold + soldDirect} 🪙  +${xp} ⭐`,
      '#fde047'
    );
    if (soldDirect > 0) {
      sim.state.galleons += soldDirect;
      sim.state.finance.shopRevenue += soldDirect;
    }
    if (sim.isTutorialActive() && sim.state.tutorial?.stepId === 'pasture_harvest_and_stock') {
      sim.state.tutorial.pastureHarvestedInStep3 = true;
      sim.state.tutorial.minimized = false;
      const hasEmptyPasture = sim.state.buildings.some(
        (x) => getCatalogItem(x.itemId)?.isAnimalPasturePlot && !x.pastureAnimalId
      );
      if (!hasEmptyPasture) {
        sim.advanceTutorialStep('pasture_harvest_and_stock');
      }
    }
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ok: true,
      msg:
        added > 0
          ? `🐾 Thu hoạch +${added} ${goodMeta.emoji} ${goodMeta.name} từ ${animal.name} (+${compostGain} 🌿 Phân Ủ, +${gold} Sickle, +${xp} ⭐)!`
          : `🏡 Kho Nông Sản đã đầy — bán trực tiếp sản vật thu +${gold + soldDirect} Sickle (+${compostGain} 🌿 Phân Ủ)!`,
    };
}

export interface FarmBatchResult {
  ok: boolean;
  processed: number;
  skipped: number;
  totalGold: number;
  totalXp: number;
  msg: string;
}

interface FarmBatchOptions {
  icon: string;
  action: (uid: string) => { ok: boolean; msg: string };
}

function farmRunBatch(sim: ParkSimulation, uids: string[], options: FarmBatchOptions): FarmBatchResult {
  if (sim.isVisitingNeighbor) {
    return {
      ok: false,
      processed: 0,
      skipped: uids.length,
      totalGold: 0,
      totalXp: 0,
      msg: 'Chế độ Khách Tham Quan — thao tác hàng loạt chỉ dùng trong thung lũng của bạn.',
    };
  }

  const uniqueUids = [...new Set(uids)];
  const beforeGold = sim.state.galleons;
  const beforeXp = sim.state.xp;

  // Gộp N lần saveToStorage + N lần onUiChange (mà từng API đơn lẻ gọi bên trong)
  // xuống đúng 1 lần commit ở cuối batch — tránh serialize bản lưu + refresh DOM
  // từng ô gây GC stutter khi kéo brush / bấm "Tất cả".
  sim.batchOperationActive = true;
  const savedOnUiChange = sim.onUiChange;
  sim.onUiChange = null;
  let processed = 0;
  try {
    for (const uid of uniqueUids) {
      if (options.action(uid).ok) processed++;
    }
  } finally {
    sim.onUiChange = savedOnUiChange;
    sim.batchOperationActive = false;
    if (processed > 0) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
  }

  const totalGold = Math.max(0, sim.state.galleons - beforeGold);
  const totalXp = Math.max(0, sim.state.xp - beforeXp);
  const skipped = uniqueUids.length - processed;
  return {
    ok: processed > 0,
    processed,
    skipped,
    totalGold,
    totalXp,
    msg: processed > 0
      ? `${options.icon} Đã xử lý ${processed} khu vực${skipped > 0 ? `, bỏ qua ${skipped}` : ''}.`
      : 'Không có khu vực nào sẵn sàng để xử lý.',
  };
}

export function farmBatchWaterCrops(sim: ParkSimulation, uids: string[]): FarmBatchResult {
  return farmRunBatch(sim, uids, { icon: '💧', action: (uid) => farmWaterCropPlot(sim, uid) });
}

export function farmBatchHarvestCrops(sim: ParkSimulation, uids: string[]): FarmBatchResult {
  return farmRunBatch(sim, uids, { icon: '🌾', action: (uid) => farmHarvestCropPlot(sim, uid) });
}

export function farmBatchFeedPastures(sim: ParkSimulation, uids: string[]): FarmBatchResult {
  return farmRunBatch(sim, uids, { icon: '🌾', action: (uid) => farmFeedAnimalPasture(sim, uid) });
}

export function farmBatchHarvestPastures(sim: ParkSimulation, uids: string[]): FarmBatchResult {
  return farmRunBatch(sim, uids, { icon: '🐾', action: (uid) => farmHarvestAnimalPasture(sim, uid) });
}

export function farmBatchPlantCrops(
  sim: ParkSimulation,
  uids: string[],
  cropId: FarmCropId
): FarmBatchResult {
  return farmRunBatch(sim, uids, {
    icon: '🌱',
    action: (uid) => farmPlantCropOnPlot(sim, uid, cropId),
  });
}

export function farmClearAnimalFromPasture(sim: ParkSimulation, uid: string): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể đổi thú trên đồng cỏ bạn bè!' };
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b || !b.pastureAnimalId) {
      return { ok: false, msg: 'Đồng cỏ đang trống sẵn rồi!' };
    }
    const animal = PASTURE_ANIMALS[b.pastureAnimalId];
    const paidBasis =
      typeof b.pasturePaidSickle === 'number' && Number.isFinite(b.pasturePaidSickle)
        ? Math.max(0, b.pasturePaidSickle)
        : (animal?.cost ?? 0);
    const refund = Math.round(paidBasis * 0.5);
    b.pastureAnimalId = null;
    b.pastureStockedAt = undefined;
    b.pastureReadyAt = undefined;
    b.pasturePaidSickle = undefined;
    b.pastureFedBoost = false;
    b.pastureGourmetBoost = false;
    b.readyBubbles = 0;
    b.storedSickle = 0;
    b.storedXp = 0;
    if (!sim.state.sandboxMode && refund > 0) {
      sim.state.galleons += refund;
      sim.pendingDemolishRefundSickles += refund;
    }
    sim.audio.playClick();
    if (!sim.batchOperationActive) {
      sim.saveToStorage();
      sim.onUiChange?.();
    }
    return {
      ok: true,
      msg: `🐾 Đã đưa ${animal?.emoji ?? '🐾'} ${animal?.name ?? 'thú'} về chuồng nghỉ${refund > 0 ? ` (hoàn +${refund} Sickle)` : ''} — có thể chọn thú mới!`,
    };
}

// ==================== BẬC ĐẤT MÀU MỠ (I..V), PHÂN Ủ THẢO DƯỢC & THỨC ĂN THƯỢNG HẠNG ====================

export interface PlotSoilUpgradeCostInfo {
  currentTier: SoilFertilityTier;
  currentMeta: SoilTierMeta;
  nextTier: SoilFertilityTier | null;
  nextMeta: SoilTierMeta | null;
  compostCost: number;
  compostOwned: number;
  missingCompost: number;
  baseSickleCost: number;
  effectiveSickleCost: number;
  unlockedByLevel: boolean;
  canAfford: boolean;
}

export function farmGetPlotEffectiveSoilTier(
  sim: ParkSimulation,
  b: Pick<PlacedBuilding, 'gx' | 'gy' | 'soilTier'>
): SoilFertilityTier {
  const fromCoord = sim.state.plotSoilState?.[`${b.gx},${b.gy}`]?.soilTier ?? 1;
  const raw = Math.max(1, Math.min(5, Math.max(b.soilTier ?? 1, fromCoord)));
  return raw as SoilFertilityTier;
}

export function farmGetPlotSoilUpgradeCostInfo(
  sim: ParkSimulation,
  uid: string
): PlotSoilUpgradeCostInfo | null {
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) return null;
  const item = getCatalogItem(b.itemId);
  if (!item?.isFarmlandPlot) return null;
  const currentTier = farmGetPlotEffectiveSoilTier(sim, b);
  const currentMeta = getSoilTierInfo(currentTier);
  const nextTier = currentTier < 5 ? ((currentTier + 1) as SoilFertilityTier) : null;
  const nextMeta = nextTier ? SOIL_TIERS[nextTier] : null;
  const compostOwned = Math.max(0, Math.floor(sim.state.herbalCompost ?? 0));
  if (!nextMeta) {
    return {
      currentTier,
      currentMeta,
      nextTier: null,
      nextMeta: null,
      compostCost: 0,
      compostOwned,
      missingCompost: 0,
      baseSickleCost: 0,
      effectiveSickleCost: 0,
      unlockedByLevel: false,
      canAfford: false,
    };
  }
  const unlockedByLevel = Boolean(sim.state.sandboxMode) || sim.state.level >= nextMeta.unlockLevel;
  const compostUsed = Math.min(compostOwned, nextMeta.upgradeCompost);
  const missingCompost = Math.max(0, nextMeta.upgradeCompost - compostUsed);
  const baseSickleCost = nextMeta.upgradeSickle;
  const effectiveSickleCost = sim.state.sandboxMode
    ? 0
    : baseSickleCost + missingCompost * COMPOST_SHORTAGE_BUYOUT_SICKLE;
  const canAfford =
    unlockedByLevel && (Boolean(sim.state.sandboxMode) || sim.state.galleons >= effectiveSickleCost);
  return {
    currentTier,
    currentMeta,
    nextTier,
    nextMeta,
    compostCost: nextMeta.upgradeCompost,
    compostOwned,
    missingCompost,
    baseSickleCost,
    effectiveSickleCost,
    unlockedByLevel,
    canAfford,
  };
}

export function farmUpgradePlotSoilTier(
  sim: ParkSimulation,
  uid: string
): { ok: boolean; msg: string; newTier?: SoilFertilityTier } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể cải tạo đất của bạn bè!' };
  }
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) return { ok: false, msg: 'Không tìm thấy thửa đất canh tác!' };
  const info = farmGetPlotSoilUpgradeCostInfo(sim, uid);
  if (!info || !info.nextTier || !info.nextMeta) {
    return { ok: false, msg: 'Thửa ruộng đã đạt Đỉnh Đất Tro Phượng Hoàng (Bậc V)!' };
  }
  if (!info.unlockedByLevel) {
    return {
      ok: false,
      msg: `🌿 ${info.nextMeta.nameVi} (Bậc ${info.nextMeta.labelRom}) mở khoá ở Cấp ${info.nextMeta.unlockLevel}!`,
    };
  }
  if (!sim.state.sandboxMode && sim.exchangeInFlight && info.effectiveSickleCost > 0) {
    return { ok: false, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
  }
  if (!sim.state.sandboxMode && sim.state.galleons < info.effectiveSickleCost) {
    return {
      ok: false,
      msg: `Cần ${info.effectiveSickleCost.toLocaleString('vi-VN')} Sickle để nâng lên ${info.nextMeta.nameVi}!`,
    };
  }

  const now = Date.now();
  let spendDesc = '';
  if (!sim.state.sandboxMode) {
    const usedCompost = Math.min(info.compostOwned, info.compostCost);
    sim.state.herbalCompost = Math.max(0, info.compostOwned - usedCompost);
    sim.state.galleons -= info.effectiveSickleCost;
    sim.state.finance.constructionSpent += info.effectiveSickleCost;
    spendDesc = ` (-${usedCompost} 🌿, -${info.effectiveSickleCost.toLocaleString('vi-VN')} Sickle)`;
  }

  const soilKey = `${b.gx},${b.gy}`;
  const prevEntry = sim.state.plotSoilState?.[soilKey];
  b.soilTier = info.nextTier;
  sim.state.plotSoilState = {
    ...(sim.state.plotSoilState ?? {}),
    [soilKey]: {
      lastFamily: prevEntry?.lastFamily ?? 'grain',
      fatigueStep: prevEntry?.fatigueStep ?? Math.max(0, b.harvestCycleCount ?? 0),
      soilTier: info.nextTier,
      updatedAt: now,
    },
  };

  const xpGain = 18 * info.nextTier;
  sim.addXp(xpGain);
  sim.addHarvestFeastPoints(8);
  sim.audio.playLevelUp();
  sim.onBuildingTactile?.(b.uid);
  sim.spawnFloatingText(
    b.gx + 1,
    b.gy + 1,
    `🌱 ${info.nextMeta.nameVi} (Bậc ${info.nextMeta.labelRom})!`,
    '#34d399'
  );
  if (!sim.batchOperationActive) {
    sim.saveToStorage();
    sim.onUiChange?.();
  }
  return {
    ok: true,
    newTier: info.nextTier,
    msg: `🌱 Nâng thành công lên ${info.nextMeta.nameVi} (Bậc ${info.nextMeta.labelRom} • +${info.nextMeta.yieldBonus} nông sản/vụ, ×${info.nextMeta.harvestGoldXpMult.toFixed(2)} 🪙/⭐)${spendDesc}!`,
  };
}

export function farmFertilizeCropPlotWithCompost(
  sim: ParkSimulation,
  uid: string
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể bón phân cho ruộng bạn bè!' };
  }
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) return { ok: false, msg: 'Không tìm thấy thửa đất canh tác!' };
  const item = getCatalogItem(b.itemId);
  if (!item?.isFarmlandPlot) {
    return { ok: false, msg: 'Chỉ thửa đất canh tác mới bón được Phân Ủ Thảo Dược!' };
  }
  if (b.cropCompostBoost) {
    return { ok: false, msg: 'Thửa đất này đã được bón 🌿 Phân Ủ Thảo Dược cho vụ hiện tại rồi!' };
  }
  const haveCompost = Math.max(0, Math.floor(sim.state.herbalCompost ?? 0));
  if (!sim.state.sandboxMode && haveCompost < 1) {
    return {
      ok: false,
      msg: 'Túi chưa có 🌿 Phân Ủ Thảo Dược — hãy thu hoạch Đồng Cỏ Chăn Thả hoặc Chợ Phiên để nhận thêm!',
    };
  }

  if (!sim.state.sandboxMode) {
    sim.state.herbalCompost = haveCompost - 1;
  }
  const now = Date.now();
  b.cropCompostBoost = true;
  b.harvestCycleCount = 0;
  const soilKey = `${b.gx},${b.gy}`;
  const prevSoil = sim.state.plotSoilState?.[soilKey];
  const curTier = farmGetPlotEffectiveSoilTier(sim, b);
  sim.state.plotSoilState = {
    ...(sim.state.plotSoilState ?? {}),
    [soilKey]: {
      lastFamily: prevSoil?.lastFamily ?? 'grain',
      fatigueStep: 0,
      ...(curTier > 1 ? { soilTier: curTier } : {}),
      updatedAt: now,
    },
  };
  sim.addXp(6);
  sim.audio.playSpell();
  sim.onBuildingTactile?.(b.uid);
  sim.spawnFloatingText(b.gx + 1, b.gy + 1, '🌿 Bón Phân Ủ! +2 Vụ & Hết Mỏi Đất!', '#4ade80');
  if (!sim.batchOperationActive) {
    sim.saveToStorage();
    sim.onUiChange?.();
  }
  return {
    ok: true,
    msg: '🌿 Đã bón 1 Phân Ủ Thảo Dược! Vụ này thu thêm +2 nông sản và đã xoá sạch mỏi đất (+6 ⭐)!',
  };
}

export function farmGetAvailableGourmetFeedCrop(sim: ParkSimulation): FarmCropId | null {
  for (const cid of GOURMET_FEED_CROP_PRIORITY) {
    if (sim.getFarmItemCount(cid) >= GOURMET_FEED_QTY) {
      return cid;
    }
  }
  return null;
}

export function farmFeedAnimalPastureGourmet(
  sim: ParkSimulation,
  uid: string
): { ok: boolean; msg: string; cropUsed?: FarmCropId } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể dùng khẩu phần thượng hạng trên đồng cỏ bạn!' };
  }
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b || !b.pastureAnimalId || !b.pastureReadyAt) {
    return { ok: false, msg: 'Đồng cỏ đang trống — hãy chọn thú thả vào trước nhé!' };
  }
  const now = Date.now();
  if (now >= b.pastureReadyAt) {
    return { ok: false, msg: 'Sản vật đồng cỏ đã sẵn sàng — hãy thu hoạch ngay!' };
  }
  if (b.pastureGourmetBoost) {
    return { ok: false, msg: 'Đàn thú đã được ăn Khẩu Phần Thượng Hạng (×2 sản lượng & +2 🌿) ở chu kỳ này rồi!' };
  }

  const pickCrop = sim.state.sandboxMode ? 'ottery_wheat' : farmGetAvailableGourmetFeedCrop(sim);
  if (!pickCrop) {
    return {
      ok: false,
      msg: `Cần ${GOURMET_FEED_QTY} nông sản đồng (Lúa Mì/Bắp/Cà Rốt/Bắp Cải/Bí Ngô/Khoai Tây) trong Kho Đỏ để thưởng Bữa Thượng Hạng!`,
    };
  }
  const cropMeta = FARM_CROPS[pickCrop];
  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(pickCrop, GOURMET_FEED_QTY);
  }

  b.pastureGourmetBoost = true;
  if (!b.pastureFedBoost) {
    const leftMs = b.pastureReadyAt - now;
    const savedMs = Math.max(3000, Math.round(leftMs * 0.35));
    b.pastureReadyAt = Math.max(now + 1000, b.pastureReadyAt - savedMs);
    b.pastureFedBoost = true;
  }
  sim.addXp(10);
  sim.recordQuestProgress('feed_creatures', undefined, 1);
  sim.recordMultitaskProgress?.('pasture_feed', 1, now);
  sim.audio.playLevelUp();
  sim.onBuildingTactile?.(b.uid);
  sim.spawnFloatingText(b.gx + 1, b.gy + 1, '🌽 Thượng Hạng! ×2 Sản Lượng & +2 🌿!', '#fde047');
  if (!sim.batchOperationActive) {
    sim.saveToStorage();
    sim.onUiChange?.();
  }
  return {
    ok: true,
    cropUsed: pickCrop,
    msg: `🌽 Đã thưởng ${GOURMET_FEED_QTY} ${cropMeta.emoji} ${cropMeta.name}: Chu kỳ này thu ×2 sản phẩm, +50% Sickle/XP & +2 🌿 Phân Ủ!`,
  };
}

// ==================== CHỢ PHIÊN HOGSMEADE (TIÊU ĐIỂM +50% & THƯƠNG VỤ HÀNG NGÀY) ====================

const MARKET_GOOD_CANDIDATES: ReadonlyArray<{ id: FarmGoodId; minLevel: number }> = [
  { id: 'cinnamon_apple_pie', minLevel: 1 },
  { id: 'fine_wheat_flour', minLevel: 1 },
  { id: 'farm_egg_wool', minLevel: 1 },
  { id: 'creamy_dairy_milk', minLevel: 1 },
  { id: 'pumpkin_pie', minLevel: 2 },
  { id: 'blossom_honey_jar', minLevel: 3 },
  { id: 'weasley_sweater_w', minLevel: 3 },
  { id: 'honey_apple_cider', minLevel: 4 },
  { id: 'frothy_butterbeer', minLevel: 6 },
  { id: 'choc_frog_sweet', minLevel: 6 },
  { id: 'sprout_growth_elixir', minLevel: 6 },
  { id: 'floral_bouquet_gift', minLevel: 6 },
];

function hashStringSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildDailyMarketFairState(level: number, dayKey: string, seedOffset = 0): HogsmeadeMarketFairState {
  const safeLevel = Math.max(1, Math.floor(level || 1));
  const seed = hashStringSeed(`${dayKey}#${seedOffset}`);
  const unlockedCrops = (Object.keys(FARM_CROPS) as FarmCropId[]).filter(
    (cid) => !cid.startsWith('yule_') && !cid.startsWith('vn_') && FARM_CROPS[cid].unlockLevel <= safeLevel
  );
  const cropPool: FarmCropId[] = unlockedCrops.length > 0 ? unlockedCrops : ['ottery_wheat'];
  const unlockedGoods = MARKET_GOOD_CANDIDATES.filter(
    (g) => g.minLevel <= safeLevel && g.id in FARM_GOODS
  ).map((g) => g.id);
  const goodPool: FarmGoodId[] = unlockedGoods.length > 0 ? unlockedGoods : ['cinnamon_apple_pie'];

  const spotlightCropId = cropPool[seed % cropPool.length];
  const spotlightGoodId = goodPool[(seed >>> 3) % goodPool.length];

  const bulkCrop = cropPool[(seed + seedOffset + 1) % cropPool.length];
  const bulkMeta = FARM_CROPS[bulkCrop];
  const bulkQty = safeLevel >= 10 ? 4 : 3;

  const barterInputs: FarmItemId[] = ['ottery_wheat', 'honey_carrot', 'garden_pumpkin', 'farm_egg_wool', 'creamy_dairy_milk'];
  const barterInput = barterInputs[(seed + seedOffset + 2) % barterInputs.length];
  const seedRewardCrop = cropPool[(seed + seedOffset + 3) % cropPool.length];

  const artisanGood = goodPool[(seed + seedOffset + 1) % goodPool.length];
  const artisanMeta = FARM_GOODS[artisanGood];
  const artisanQty = safeLevel >= 14 ? 2 : 1;

  const deals: MarketFairDeal[] = [
    {
      id: `deal_bulk_${dayKey}_${seedOffset}`,
      kind: 'bulk_buyout',
      merchantName: 'Bà Rosmerta • Quầy Sỉ Ba Cây Chổi',
      merchantEmoji: '🍺',
      inputItemId: bulkCrop,
      inputQty: bulkQty,
      rewardSickle: Math.max(20, Math.round(bulkMeta.sellValue * bulkQty * 1.65) + 12),
      rewardXp: 20,
      rewardCompost: 2,
      rewardFeastPoints: 14,
      claimed: false,
    },
    {
      id: `deal_seed_${dayKey}_${seedOffset}`,
      kind: 'seed_barter',
      merchantName: 'Giáo Sư Sprout • Quầy Ươm Giống',
      merchantEmoji: '🌿',
      inputItemId: barterInput,
      inputQty: 2,
      rewardSickle: 10,
      rewardXp: 18,
      rewardSeedCropId: seedRewardCrop,
      rewardSeedQty: 3,
      rewardMorningDew: 1,
      rewardFeastPoints: 14,
      claimed: false,
    },
    {
      id: `deal_plug_${dayKey}_${seedOffset}`,
      kind: 'artisan_plug',
      merchantName: 'Ông Arthur • Sạp Cơ Khí Hang Sóc',
      merchantEmoji: '🔌',
      inputItemId: artisanGood,
      inputQty: artisanQty,
      rewardSickle: Math.max(28, Math.round(artisanMeta.sellValue * artisanQty * 1.55) + 18),
      rewardXp: 24,
      rewardMugglePlug: 1,
      rewardTimeSand: 1,
      rewardFeastPoints: 24,
      claimed: false,
    },
  ];

  return {
    dayKey,
    spotlightCropId,
    spotlightGoodId,
    spotlightLotsSold: 0,
    rerollsUsed: 0,
    seedOffset,
    deals,
  };
}

export function farmEnsureMarketFairState(sim: ParkSimulation): HogsmeadeMarketFairState {
  const dayKey = getVietnamCalendarKey();
  const cur = sim.state.marketFair;
  if (!cur || cur.dayKey !== dayKey || !Array.isArray(cur.deals) || cur.deals.length === 0) {
    const next = buildDailyMarketFairState(sim.state.level, dayKey, 0);
    sim.state.marketFair = next;
    return next;
  }
  return cur;
}

export function farmIsItemMarketSpotlight(sim: ParkSimulation, itemId: FarmItemId): boolean {
  const fair = farmEnsureMarketFairState(sim);
  return itemId === fair.spotlightCropId || itemId === fair.spotlightGoodId;
}

export function farmGetOwlOrderSpotlightBonus(
  sim: ParkSimulation,
  order: Pick<FarmOwlOrder, 'requirements'>
): { hasSpotlight: boolean; bonusCompost: number; bonusXp: number; bonusFeastPoints: number } {
  const fair = farmEnsureMarketFairState(sim);
  const hasSpotlight = order.requirements.some(
    (r) => r.itemId === fair.spotlightCropId || r.itemId === fair.spotlightGoodId
  );
  if (!hasSpotlight) {
    return { hasSpotlight: false, bonusCompost: 0, bonusXp: 0, bonusFeastPoints: 0 };
  }
  return {
    hasSpotlight: true,
    bonusCompost: 1,
    bonusXp: 8,
    bonusFeastPoints: 6,
  };
}

export function farmSellMarketSpotlightLot(
  sim: ParkSimulation,
  kind: 'crop' | 'good'
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — hãy về trang trại nhà để bán hàng Chợ Phiên!' };
  }
  const fair = farmEnsureMarketFairState(sim);
  if (fair.spotlightLotsSold >= 3) {
    return { ok: false, msg: 'Hôm nay sạp Tiêu Điểm đã thu mua đủ 3/3 lô sỉ (hẹn ngày mai 00:00)!' };
  }
  const itemId: FarmItemId = kind === 'crop' ? fair.spotlightCropId : fair.spotlightGoodId;
  const qty = kind === 'crop' ? 2 : 1;
  const have = sim.getFarmItemCount(itemId);
  if (!sim.state.sandboxMode && have < qty) {
    const meta = getFarmItemMeta(itemId);
    return { ok: false, msg: `Cần ${qty} ${meta.emoji} ${meta.name} trong Kho Đỏ để bán 1 lô sỉ Tiêu Điểm!` };
  }

  const meta = getFarmItemMeta(itemId);
  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(itemId, qty);
  }
  const gold = Math.max(16, Math.round(meta.sellValue * qty * 1.6) + 12);
  const xp = 15;
  fair.spotlightLotsSold += 1;
  sim.state.galleons += gold;
  sim.state.finance.shopRevenue += gold;
  sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1);
  sim.addXp(xp);
  sim.addHarvestFeastPoints(12);
  sim.recordQuestProgress('harvest_galleons', undefined, gold);
  sim.recordQuestProgress('sell_farm_trade', undefined, 1);
  sim.audio.playCoinChime?.();
  sim.audio.playHarvestBubble();
  const msg = `🎪 Bán lô sỉ Tiêu Điểm ${qty} ${meta.emoji} ${meta.name} (${fair.spotlightLotsSold}/3): +${gold} Sickle, +1 🌿 Phân Ủ & +${xp} ⭐!`;
  sim.onToast?.(msg, '🎪');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function farmFulfillMarketFairDeal(
  sim: ParkSimulation,
  dealId: string
): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể giao dịch Chợ Phiên ở vườn bạn!' };
  }
  const fair = farmEnsureMarketFairState(sim);
  const deal = fair.deals.find((d) => d.id === dealId);
  if (!deal) return { ok: false, msg: 'Không tìm thấy sạp thương vụ này!' };
  if (deal.claimed) return { ok: false, msg: 'Thương vụ này đã chốt đơn hôm nay rồi!' };

  const have = sim.getFarmItemCount(deal.inputItemId);
  const inMeta = getFarmItemMeta(deal.inputItemId);
  if (!sim.state.sandboxMode && have < deal.inputQty) {
    return {
      ok: false,
      msg: `Cần ${deal.inputQty} ${inMeta.emoji} ${inMeta.name} trong Kho Đỏ để đổi với ${deal.merchantName}!`,
    };
  }

  if (!sim.state.sandboxMode) {
    sim.consumeFarmItemFromBarn(deal.inputItemId, deal.inputQty);
  }
  deal.claimed = true;

  sim.state.galleons += deal.rewardSickle;
  sim.state.finance.shopRevenue += deal.rewardSickle;
  if (deal.rewardCompost) {
    sim.state.herbalCompost = Math.min(
      99999,
      Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + deal.rewardCompost
    );
  }
  if (deal.rewardSeedCropId && deal.rewardSeedQty) {
    sim.addCropSeeds(deal.rewardSeedCropId, deal.rewardSeedQty);
  }
  if (deal.rewardMorningDew) {
    sim.state.morningDewPhials = Math.min(99, (sim.state.morningDewPhials ?? 0) + deal.rewardMorningDew);
  }
  if (deal.rewardMugglePlug) {
    const barn = sim.ensureFarmBarn();
    barn.goods.muggle_plug_kit = (barn.goods.muggle_plug_kit ?? 0) + deal.rewardMugglePlug;
  }
  if (deal.rewardTimeSand) {
    sim.state.timeSand += deal.rewardTimeSand;
  }
  sim.addXp(deal.rewardXp);
  sim.addHarvestFeastPoints(deal.rewardFeastPoints ?? 14);
  sim.recordQuestProgress('harvest_galleons', undefined, deal.rewardSickle);
  sim.recordQuestProgress('sell_farm_trade', undefined, 1);
  sim.audio.playCoinChime?.();
  sim.audio.playLevelUp();

  const extras: string[] = [];
  if (deal.rewardCompost) extras.push(`+${deal.rewardCompost} 🌿`);
  if (deal.rewardSeedCropId && deal.rewardSeedQty) {
    const sc = FARM_CROPS[deal.rewardSeedCropId];
    extras.push(`+${deal.rewardSeedQty} hạt ${sc.emoji}`);
  }
  if (deal.rewardMorningDew) extras.push(`+${deal.rewardMorningDew} 🧪`);
  if (deal.rewardMugglePlug) extras.push(`+${deal.rewardMugglePlug} 🔌`);
  if (deal.rewardTimeSand) extras.push(`+${deal.rewardTimeSand} ⏳`);

  const msg = `🎪 Đã chốt sạp ${deal.merchantEmoji} ${deal.merchantName}: +${deal.rewardSickle} Sickle, +${deal.rewardXp} ⭐${extras.length ? ` (${extras.join(', ')})` : ''}!`;
  sim.onToast?.(msg, deal.merchantEmoji);
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function farmRerollMarketFairDeals(sim: ParkSimulation): { ok: boolean; msg: string } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể làm mới Chợ Phiên ở vườn bạn!' };
  }
  const fair = farmEnsureMarketFairState(sim);
  if (fair.rerollsUsed >= 1) {
    return { ok: false, msg: 'Hôm nay đã dùng hết lượt làm mới 3 thương vụ Chợ Phiên (reset lúc 00:00)!' };
  }
  const nextOffset = fair.seedOffset + 1;
  const fresh = buildDailyMarketFairState(sim.state.level, fair.dayKey, nextOffset);
  const mergedDeals = fresh.deals.map((d, i) =>
    fair.deals[i]?.claimed ? fair.deals[i] : d
  );
  sim.state.marketFair = {
    ...fresh,
    deals: mergedDeals,
    spotlightCropId: fair.spotlightCropId,
    spotlightGoodId: fair.spotlightGoodId,
    spotlightLotsSold: fair.spotlightLotsSold,
    rerollsUsed: 1,
    seedOffset: nextOffset,
  };
  sim.audio.playClick();
  const msg = '🔄 Đã mời đoàn thương lái Chợ Phiên Hogsmeade mới mở 3 sạp giao dịch!';
  sim.onToast?.(msg, '🎪');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function farmReplantPlotLastCrop(
  sim: ParkSimulation,
  uid: string
): { ok: boolean; needSeedAcquire?: boolean; cropId?: FarmCropId; msg: string } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể gieo lại trên ruộng bạn bè!' };
  }
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) return { ok: false, msg: 'Không tìm thấy thửa đất canh tác!' };
  const barn = sim.ensureFarmBarn();
  const targetCropId = b.lastPlantedCropId ?? barn.lastPlantedCropId;
  if (!targetCropId || !(targetCropId in FARM_CROPS)) {
    return { ok: false, msg: 'Chưa có vụ trước để gieo lại — hãy chọn một hạt giống nhé!' };
  }
  const res = farmPlantCropOnPlot(sim, uid, targetCropId);
  return { ...res, cropId: targetCropId };
}

export function farmBatchReplantLastCrops(
  sim: ParkSimulation
): { ok: boolean; count: number; msg: string } {
  if (sim.isVisitingNeighbor) {
    return { ok: false, count: 0, msg: 'Không thể gieo hạt tại vườn bạn bè!' };
  }
  const barn = sim.ensureFarmBarn();
  const now = Date.now();
  const emptyPlots = sim.state.buildings.filter((b) => {
    const it = getCatalogItem(b.itemId);
    return Boolean(it?.isFarmlandPlot && !b.cropId && now >= b.constructEndsAt);
  });
  if (emptyPlots.length === 0) {
    return { ok: false, count: 0, msg: 'Hiện không có ô đất trống nào để gieo lại!' };
  }
  sim.batchOperationActive = true;
  let planted = 0;
  try {
    for (const plot of emptyPlots) {
      const cid = plot.lastPlantedCropId ?? barn.lastPlantedCropId;
      if (!cid || !(cid in FARM_CROPS)) continue;
      if (farmPlantCropOnPlot(sim, plot.uid, cid).ok) {
        planted++;
      }
    }
  } finally {
    sim.batchOperationActive = false;
  }
  if (planted > 0) {
    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      count: planted,
      msg: `🌱 Đã gieo lại vụ trước trên ${planted} thửa đất trống!`,
    };
  }
  return {
    ok: false,
    count: 0,
    msg: 'Chưa đủ hạt giống vụ trước trong túi — hãy mua thêm hoặc Đố nhận hạt 0 Sickle!',
  };
}

export function farmReviveFruitTree(
  sim: ParkSimulation,
  uid: string,
  friendHelperName?: string
): { ok: boolean; msg: string } {
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) return { ok: false, msg: 'Không tìm thấy vườn cây ăn quả!' };
  const item = getCatalogItem(b.itemId);
  if (!item || item.id !== 'burrow_apple_orchard') {
    return { ok: false, msg: 'Công trình này không phải vườn cây ăn quả lâu năm!' };
  }
  if (!b.needsTreeRevival) {
    return { ok: false, msg: 'Vườn cây đang xanh tốt và tiếp tục kết trái!' };
  }
  if (!friendHelperName) {
    if (sim.isVisitingNeighbor) {
      return sim.helpVisitedNeighborBuilding(uid);
    }
    const compostHave = Math.max(0, Math.floor(sim.state.herbalCompost ?? 0));
    if (!sim.state.sandboxMode && compostHave < 1) {
      return {
        ok: false,
        msg: 'Cần 1 🌿 Phân Ủ Thảo Dược (hoặc nhờ bạn bè sang thăm chăm giúp) để hồi sinh Vườn Táo!',
      };
    }
    if (!sim.state.sandboxMode) {
      sim.state.herbalCompost = Math.max(0, compostHave - 1);
    }
  }

  b.needsTreeRevival = false;
  b.orchardHarvestsUsed = 0;
  b.lastTickAt = Date.now();
  const added = sim.addFarmItemToBarn('burrow_apple', 2);
  sim.addXp(12);
  sim.addHarvestFeastPoints(8);
  sim.recordFarmScoreAction('fruit_tree_revive');
  sim.audio.playSpell();
  sim.spawnFloatingText(
    b.gx + item.width * 0.5,
    b.gy + item.height * 0.5,
    `🍎 Hồi sinh cây! +${Math.max(2, added)} Táo +12 ⭐`,
    '#86efac'
  );
  const msg = friendHelperName
    ? `🌿 ${friendHelperName} đã hồi sinh Vườn Táo Hang Sóc — tặng ngay +2 🍎 Táo & 3 vụ mùa mới!`
    : `🌿 Đã bón Phân Ủ hồi sinh Vườn Táo Hang Sóc (+${added} 🍎 Táo vào Kho & +12 ⭐)!`;
  sim.onToast?.(msg, '🍎');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export interface LocatedItemSource {
  kind: 'workshop' | 'plot' | 'pasture' | 'none';
  uid?: string;
  gx?: number;
  gy?: number;
  cropId?: FarmCropId;
  animalId?: PastureAnimalId;
  recipeId?: string;
  msg: string;
}

export function farmLocateItemSource(
  sim: ParkSimulation,
  itemId: FarmItemId
): LocatedItemSource {
  const now = Date.now();
  if (itemId in FARM_CROPS) {
    const cid = itemId as FarmCropId;
    const crop = FARM_CROPS[cid];
    // Prefer an already ripe or growing plot of this crop, else an empty plot, else any farmland plot
    const ripeOrGrowing = sim.state.buildings.find((b) => {
      const it = getCatalogItem(b.itemId);
      return Boolean(it?.isFarmlandPlot && b.cropId === cid && now >= b.constructEndsAt);
    });
    const emptyPlot = sim.state.buildings.find((b) => {
      const it = getCatalogItem(b.itemId);
      return Boolean(it?.isFarmlandPlot && !b.cropId && now >= b.constructEndsAt);
    });
    const anyPlot =
      ripeOrGrowing ??
      emptyPlot ??
      sim.state.buildings.find((b) => Boolean(getCatalogItem(b.itemId)?.isFarmlandPlot));
    if (anyPlot) {
      return {
        kind: 'plot',
        uid: anyPlot.uid,
        gx: anyPlot.gx + 1,
        gy: anyPlot.gy + 1,
        cropId: cid,
        msg: emptyPlot
          ? `🌱 Đã dẫn tới Thửa Đất trống để gieo ${crop.emoji} ${crop.name}!`
          : `🌱 Đã dẫn tới luống ${crop.emoji} ${crop.name}!`,
      };
    }
    return {
      kind: 'none',
      cropId: cid,
      msg: `Hãy đặt thêm Thửa Đất Canh Tác để gieo ${crop.name}!`,
    };
  }

  const gid = itemId as FarmGoodId;
  const goodMeta = FARM_GOODS[gid];
  // Check if produced by a pasture animal first
  const matchingAnimal = (Object.keys(PASTURE_ANIMALS) as PastureAnimalId[]).find(
    (aid) => PASTURE_ANIMALS[aid].goodId === gid
  );
  if (matchingAnimal) {
    const pasture =
      sim.state.buildings.find(
        (b) =>
          Boolean(getCatalogItem(b.itemId)?.isAnimalPasturePlot) &&
          b.pastureAnimalId === matchingAnimal &&
          now >= b.constructEndsAt
      ) ??
      sim.state.buildings.find(
        (b) => Boolean(getCatalogItem(b.itemId)?.isAnimalPasturePlot) && now >= b.constructEndsAt
      );
    if (pasture) {
      return {
        kind: 'pasture',
        uid: pasture.uid,
        gx: pasture.gx + 1,
        gy: pasture.gy + 1,
        animalId: matchingAnimal,
        msg: `🐾 Đã dẫn tới Đồng Cỏ sản xuất ${goodMeta?.name ?? gid}!`,
      };
    }
  }

  // Otherwise locate the matching Workshop building
  const recipe = FARM_WORKSHOP_RECIPES.find((r) => r.goodId === gid);
  if (recipe) {
    const ws = sim.state.buildings.find((b) => {
      const it = getCatalogItem(b.itemId);
      return Boolean(it && it.workshopGroupId === recipe.workshopGroupId && now >= b.constructEndsAt);
    });
    if (ws) {
      const wsItem = getCatalogItem(ws.itemId)!;
      return {
        kind: 'workshop',
        uid: ws.uid,
        gx: ws.gx + wsItem.width * 0.5,
        gy: ws.gy + wsItem.height * 0.5,
        recipeId: recipe.id,
        msg: `🔥 Đã dẫn tới ${wsItem.name} để chế biến ${goodMeta?.name ?? gid}!`,
      };
    }
    return {
      kind: 'none',
      recipeId: recipe.id,
      msg: `Hãy xây xưởng phù hợp để chế biến ${goodMeta?.name ?? gid}!`,
    };
  }

  return {
    kind: 'none',
    msg: `Hãy kiểm tra Kho Nông Sản hoặc Chợ Phiên để tìm ${goodMeta?.name ?? gid}!`,
  };
}
