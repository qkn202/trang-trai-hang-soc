// Tách tự động từ src/sim/simulation.ts (P0.2 — tách god file theo domain).
// Pattern delegation: hàm nhận `sim` để giữ nguyên state, không đổi hành vi gameplay.

import {
  computeEconomicCycleSeconds,
  FARM_CROPS,
  FARM_GOODS,
  FARM_WORKSHOP_RECIPES,
  FarmWorkshopRecipe,
  formatDurationCompactVi,
  getCatalogItem,
  getFarmItemMeta,
  getWorkshopStarSpeedMultiplier,
} from '../data/catalog';
import { getLevelInfo, getWinsRequiredForNextLevel, MAX_LEVEL } from '../data/levels';
import { computeCargoDepartFarmXp, computeOwlOrderFarmXp } from './farmScoreEngine';
import { villagersTriggerNearbyCheer } from './simulationVillagers';
import {
  advanceHayDayHarvestDropMeter,
  getEffectiveWorkshopQueueCapacity,
  getWorkshopMasteryInfo,
  MAX_WORKSHOP_READY_GOODS,
} from './hayDayFarming';
import {
  computeApiaryPollinationInfo,
  getHarvestFeastActivePerks,
  getSeasonWorkshopSpeedMult,
  recordMultitaskProgress,
  RIVER_BOAT_EARLY_BIRD_WINDOW_SEC,
} from './hayDay2026Depth';
import {
  createGardenQuest,
  createInitialGardenQuests,
  createOwlOrderQuest,
  GARDEN_QUEST_DAILY_LIMIT,
  GARDEN_QUEST_MILESTONE_EVERY,
  GARDEN_QUEST_REROLL_COOLDOWN_MS,
  GARDEN_QUEST_SLOTS,
  GardenQuestContextOptions,
  HARVEST_FEAST_TIERS,
  STORY_QUESTS,
} from '../data/quests';
import {
  CRAFT_RECIPES,
  CRAFTED_TO_BARN_EQUIV,
  CraftRecipeDef,
  createCargoCrates,
  RAW_INGREDIENTS_INFO,
} from '../data/synergiesAndSupply';
import { getZonePuzzleStarCost, MATCH3_BOOSTERS, MAX_MATCH3_HEARTS } from '../data/match3Levels';
import { getZoneAt, getZoneById } from '../data/zones';
import { MagicalAudio } from '../engine/audio';
import {
  CatalogItem,
  CraftedGoodId,
  ExpressCargoCrate,
  FarmCropId,
  FarmGoodId,
  FarmItemId,
  FarmOwlOrder,
  GameState,
  HarvestFeastState,
  Match3BoosterId,
  NeighborSocialState,
  PlacedBuilding,
  QuestDef,
  QuestObjectiveType,
  RibbonUnveilCelebration,
  ZoneId,
} from '../types/game';
import { getVietnamCalendarKey } from './neighborSocial';
import {
  FARM_HARVEST_CHEST_XP,
  createCanonFarmOwlOrder,
  createInitialHarvestFeastState,
  formatHarvestFeastRewardVi,
  getFarmHarvestChestXp,
} from './simulationData';
import { farmGetOwlOrderSpotlightBonus } from './simulationFarm';
import type { ParkSimulation } from './simulation';

export function questsGrantBuildingIngredientDrop(sim: ParkSimulation, 
    b: PlacedBuilding,
    item: CatalogItem | undefined,
    showFloat = true
  ): void {
    if (!item?.producesIngredient || !sim.state.supply) return;
    const ing = item.producesIngredient;
    const qty =
      item.id === 'burrow_greenhouse_canon' ||
      item.id === 'molly_apple_bakery' ||
      item.id === 'burrow_cider_apiary'
        ? 2
        : 1;
    sim.state.supply.ingredients[ing] = Math.min(
      99,
      (sim.state.supply.ingredients[ing] ?? 0) + qty
    );
    if (item.id === 'burrow_greenhouse_canon') {
      sim.state.supply.ingredients.sweet_pumpkin = Math.min(
        99,
        (sim.state.supply.ingredients.sweet_pumpkin ?? 0) + 1
      );
    }
    if (showFloat) {
      const info = RAW_INGREDIENTS_INFO[ing];
      sim.spawnFloatingText(b.gx + 0.5, b.gy, `+${qty} ${info.emoji}`, '#86efac');
    }
}

export function questsHarvestBuildingBubble(sim: ParkSimulation, uid: string): boolean {
    if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) return false;
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b) return false;
    const item = getCatalogItem(b.itemId);

    if (item?.isFarmlandPlot) {
      if (b.cropId && b.cropReadyAt && Date.now() >= b.cropReadyAt) {
        return sim.harvestCropPlot(uid).ok;
      }
      return false;
    }

    if (item?.isAnimalPasturePlot) {
      if (b.pastureAnimalId && b.pastureReadyAt && Date.now() >= b.pastureReadyAt) {
        return sim.harvestAnimalPasture(uid).ok;
      }
      return false;
    }

    const hasGoods = Boolean(b.readyFarmGoods && b.readyFarmGoods.length > 0);
    const hasFruits = Boolean(b.readyFruitCrops && b.readyFruitCrops.length > 0);
    if (b.storedSickle <= 0 && !hasGoods && !hasFruits) return false;

    const counts = new Map<FarmGoodId, number>();
    const fruitCounts = new Map<FarmCropId, number>();
    const remainingGoods: FarmGoodId[] = [];
    const remainingFruits: FarmCropId[] = [];
    if (b.readyFruitCrops && b.readyFruitCrops.length > 0) {
      for (const cid of b.readyFruitCrops) {
        const added = sim.addFarmItemToBarn(cid, 1);
        if (added > 0) {
          fruitCounts.set(cid, (fruitCounts.get(cid) ?? 0) + added);
        } else {
          remainingFruits.push(cid);
        }
      }
      b.readyFruitCrops = remainingFruits.length > 0 ? remainingFruits : undefined;
      if (fruitCounts.size > 0 && item?.id === 'burrow_apple_orchard') {
        const nextUsed = (b.orchardHarvestsUsed ?? 0) + 1;
        b.orchardHarvestsUsed = nextUsed;
        if (nextUsed >= 3) {
          b.needsTreeRevival = true;
          sim.onToast?.(
            '🍎 Vườn Táo Hang Sóc đã cho đủ 3 vụ — hãy bón 1 🌿 Phân Ủ hoặc nhờ bạn bè chăm giúp để hồi sinh cây!',
            '🍎'
          );
        }
      }
    }
    if (b.readyFarmGoods && b.readyFarmGoods.length > 0) {
      for (const gid of b.readyFarmGoods) {
        const added = sim.addFarmItemToBarn(gid, 1);
        if (added > 0) {
          counts.set(gid, (counts.get(gid) ?? 0) + added);
        } else {
          remainingGoods.push(gid);
        }
      }
      if (counts.size === 0 && fruitCounts.size === 0 && b.storedSickle <= 0) {
        sim.onToast?.(
          '📦 Kho Nông Sản Đỏ đã đầy! Hãy giao Đơn Hàng Cú hoặc nâng cấp Kho trước khi thu hàng xưởng nhé.',
          '📦'
        );
        return false;
      }
      b.readyFarmGoods = remainingGoods;
      if (remainingGoods.length > 0) {
        sim.onToast?.(
          `📦 Kho Nông Sản đã đầy — còn ${remainingGoods.length} sản phẩm chờ lấy trên mái xưởng!`,
          '📦'
        );
      }
    }

    const g = b.storedSickle;
    const x = b.storedXp;
    b.storedSickle = 0;
    b.storedXp = 0;
    const remTotal = remainingGoods.length + remainingFruits.length;
    b.readyBubbles = remTotal > 0 ? Math.min(8, remTotal) : 0;
    b.harvestCycleCount = (b.harvestCycleCount ?? 0) + 1;
    b.lastTickAt = Date.now();

    let goodsLabel = '';
    if (counts.size > 0 || fruitCounts.size > 0) {
      const parts: string[] = [];
      for (const [gid, qty] of counts.entries()) {
        parts.push(`+${qty} ${FARM_GOODS[gid].emoji}`);
      }
      for (const [cid, qty] of fruitCounts.entries()) {
        parts.push(`+${qty} ${FARM_CROPS[cid].emoji}`);
      }
      if (parts.length > 0) {
        goodsLabel = `  ${parts.join(' ')}`;
      }
    }

    sim.state.galleons += g;
    sim.state.finance.harvestRevenue += g;
    sim.state.stats.totalSickleHarvested += g;
    questsAddXp(sim, x);
    questsAddHarvestFeastPoints(sim, hasGoods ? 10 : 4);
    if (g > 0) {
      questsRecordQuestProgress(sim, 'harvest_galleons', undefined, g);
    }
    if (fruitCounts.size > 0) {
      questsRecordQuestProgress(sim, 'harvest_crops', undefined, 1);
    }
    if (item?.grantsButterbeer) {
      sim.state.stats.butterbeerServed++;
      questsRecordQuestProgress(sim, 'serve_butterbeer', undefined, 1);
    }
    questsGrantBuildingIngredientDrop(sim, b, item, true);

    sim.audio.playHarvestBubble();
    const cx = b.gx + (item ? item.width * 0.5 : 0.5);
    const cy = b.gy + (item ? item.height * 0.5 : 0.5);
    sim.spawnFloatingText(
      cx,
      cy,
      g > 0 ? `+${g} 🪙  +${x} ⭐${goodsLabel}` : `📦 Thu kho:${goodsLabel}`,
      '#fde047'
    );
    if (g > 0) {
      sim.onRewardFly?.('galleons', g, cx, cy);
    }
    sim.saveToStorage();
    sim.onUiChange?.();
    return true;
}

export interface AddXpOptions {
  /** Có cộng +1 tiến độ lên cấp mỗi khi mở Rương Mùa Gặt XP không (mặc định true; đặt false cho mini-game đã cộng trực tiếp để tránh ăn kép). */
  countTowardLevel?: boolean;
}

export function questsAddXp(sim: ParkSimulation, amount: number, options?: AddXpOptions): void {
    if (!Number.isFinite(amount) || amount <= 0) return;
    const prevXp = Math.max(0, Number.isFinite(sim.state.xp) ? sim.state.xp : 0);
    sim.state.xp = prevXp + amount;

    if (sim.state.sandboxMode || sim.isHeadmasterPreview) {
      const cap = getFarmHarvestChestXp(sim.state.level);
      sim.state.farmChestXp = Math.max(0, Math.floor(sim.state.xp)) % cap;
      return;
    }

    const baseChestXp =
      typeof sim.state.farmChestXp === 'number' && Number.isFinite(sim.state.farmChestXp)
        ? Math.max(0, Math.min(prevXp, sim.state.farmChestXp))
        : prevXp % getFarmHarvestChestXp(sim.state.level);
    let chestXp = baseChestXp + amount;
    let totalChests =
      typeof sim.state.farmHarvestChestsTotal === 'number' &&
      Number.isFinite(sim.state.farmHarvestChestsTotal)
        ? Math.max(0, Math.floor(sim.state.farmHarvestChestsTotal))
        : Math.floor(prevXp / FARM_HARVEST_CHEST_XP);

    const countTowardLevel = options?.countTowardLevel !== false;
    let chestsEarned = 0;
    let levelProgAdded = 0;
    let leveledUp = false;
    let boosterGiftTag = '';

    while (true) {
      const threshold = getFarmHarvestChestXp(sim.state.level);
      if (chestXp < threshold) break;
      chestXp -= threshold;
      chestsEarned += 1;
      totalChests += 1;

      if (totalChests % 3 === 0 && sim.state.match3) {
        const cycle: Match3BoosterId[] = ['reparo_hammer', 'row_col_cannon', 'alohomora_shuffle'];
        const pick = cycle[totalChests % cycle.length];
        sim.state.match3.boosters[pick] = (sim.state.match3.boosters[pick] ?? 0) + 1;
        const bMeta = MATCH3_BOOSTERS.find((b) => b.id === pick);
        if (bMeta) boosterGiftTag = ` +1 ${bMeta.emoji} ${bMeta.shortLabel}`;
      }

      // Dual-Track Progression (100% Pure-Gardening Path): mỗi Rương Mùa Gặt Nông Trại đóng góp +1 tiến độ lên cấp
      // với ngưỡng XP tăng dần theo cấp độ (getFarmHarvestChestXp); mini-game truyền countTowardLevel=false để không ăn kép.
      if (countTowardLevel && sim.state.level < MAX_LEVEL) {
        const reqWins = getWinsRequiredForNextLevel(sim.state.level);
        const curProg = Math.max(0, Math.round(sim.state.puzzleLevelWinsProgress ?? 0));
        const nextProg = curProg + 1;
        levelProgAdded++;
        if (nextProg >= reqWins) {
          sim.state.level += 1;
          sim.state.puzzleLevelWinsProgress = 0;
          sim.state.levelUpTrialCompletedLevel = sim.state.level;
          const info = getLevelInfo(sim.state.level);
          sim.state.galleons += info.rewardSickle;
          sim.state.timeSand += info.rewardTimeSand;
          sim.recordQuestProgress('reach_level', undefined, sim.state.level);
          leveledUp = true;
        } else {
          sim.state.puzzleLevelWinsProgress = nextProg;
        }
      }
    }

    sim.state.farmChestXp = chestXp;
    sim.state.farmHarvestChestsTotal = totalChests;

    if (chestsEarned > 0) {
      const bonusGold = chestsEarned * 18;
      const bonusSand = chestsEarned;
      sim.state.galleons += bonusGold;
      sim.state.finance.harvestRevenue += bonusGold;
      sim.state.timeSand += bonusSand;

      sim.onRewardFly?.('galleons', bonusGold);
      sim.onRewardFly?.('sand', bonusSand);
      const levelProgTag = leveledUp
        ? ` • 🎉 Lên Cấp ${sim.state.level}!`
        : levelProgAdded > 0
          ? ` • +${levelProgAdded} Tiến độ Cấp`
          : '';
      sim.onToast?.(
        `🎁 Rương Mùa Gặt Điền Trang! Nhận +${bonusGold} Sickle +${bonusSand} ⏳ Cát${boosterGiftTag}${levelProgTag}`,
        '🎁'
      );
      if (leveledUp) {
        sim.syncValleyVillagers();
        sim.onLevelUp?.(sim.state.level);
      }
      sim.saveToStorage();
    }
}

export function questsGetActiveStoryQuest(sim: ParkSimulation): QuestDef | null {
    const raw = STORY_QUESTS[sim.state.storyQuestIndex];
    if (!raw) return null;
    const progress = questsComputeObjectiveSnapshot(sim, raw.objectiveType, raw.targetId, raw.id, true);
    return {
      ...raw,
      progress,
      completed: progress >= raw.targetAmount,
      claimed: false,
    };
}

export function questsComputeObjectiveSnapshot(sim: ParkSimulation, 
    type: QuestObjectiveType,
    targetId: string | undefined,
    questId: string,
    isStory: boolean
  ): number {
    if (type === 'build_item' && targetId) {
      return sim.state.buildings.filter((b) => b.itemId === targetId).length;
    }
    if (type === 'unlock_zone' && targetId) {
      return sim.state.unlockedZones.includes(targetId as ZoneId) ? 1 : 0;
    }
    if (type === 'reach_level') {
      return sim.state.level;
    }
    if (isStory) {
      const tracked = sim.state.storyQuestProgress[questId] ?? 0;
      if (type === 'place_paths') return Math.max(tracked, sim.state.stats.pathsPlaced);
      if (type === 'serve_butterbeer') return Math.max(tracked, sim.state.stats.butterbeerServed);
      if (type === 'sell_wands') return Math.max(tracked, sim.state.stats.wandsSold);
      if (type === 'cast_spells') return Math.max(tracked, sim.state.stats.spellsCastByGuests);
      if (type === 'feed_creatures') return Math.max(tracked, sim.state.stats.creaturesFed);
      if (type === 'upgrade_star') return Math.max(tracked, sim.state.stats.starUpgradesDone);
      if (type === 'harvest_galleons') return Math.max(tracked, sim.state.stats.totalSickleHarvested);
      if (type === 'win_minigame' && !targetId) return Math.max(tracked, sim.state.stats.minigamesWon ?? 0);
      if (type === 'catch_fish') {
        const rf = sim.state.riverFishing;
        const count =
          targetId === 'cornish_sea'
            ? (rf?.seaCatches ?? 0) + (rf?.crabPotsCollected ?? 0)
            : targetId === 'lotus_lake'
              ? rf?.lakeCatches ?? 0
              : (rf?.totalCatches ?? 0) + (rf?.crabPotsCollected ?? 0);
        return Math.max(tracked, count);
      }
      if (type === 'harvest_mutation') {
        return Math.max(tracked, sim.state.growGarden?.totalMutationsHarvested ?? 0);
      }
      if (type === 'harvest_giant') {
        return Math.max(tracked, sim.state.growGarden?.totalGiantHarvests ?? 0);
      }
      if (type === 'mine_ore') {
        return Math.max(tracked, sim.state.harvestMoon?.totalOresMined ?? 0);
      }
      if (type === 'ship_goods') {
        return Math.max(tracked, sim.state.harvestMoon?.totalShippedItems ?? 0);
      }
      if (type === 'upgrade_tool') {
        const tiers = sim.state.harvestMoon?.toolTiers;
        const sumTiers = tiers
          ? tiers.watering_can + tiers.sickle + tiers.hoe + tiers.fishing_rod
          : 0;
        return Math.max(tracked, sumTiers);
      }
      if (type === 'goddess_offering') {
        return Math.max(tracked, sim.state.harvestMoon?.goddessOfferingsCount ?? 0);
      }
      if (type === 'win_contest') {
        return Math.max(tracked, sim.state.harvestMoon?.contestWinsCount ?? 0);
      }
      if (type === 'craft_workshop') {
        const masterySum = Object.values(sim.state.workshopMastery ?? {}).reduce(
          (acc, v) => acc + Math.max(0, Math.floor(v || 0)),
          0
        );
        const brewSum = Math.max(0, Math.floor(sim.state.supply?.brewCompletedCount ?? 0));
        return Math.max(
          tracked,
          sim.state.stats.workshopBatchesCompleted ?? 0,
          masterySum + brewSum
        );
      }
      if (type === 'harvest_crops') {
        return Math.max(tracked, sim.state.stats.farmHarvestsCount ?? 0);
      }
      if (type === 'plant_crops') {
        return Math.max(tracked, sim.state.stats.cropsPlantedTotal ?? 0);
      }
      if (type === 'harvest_pastures') {
        return Math.max(tracked, sim.state.stats.pasturesHarvestedTotal ?? 0);
      }
      if (type === 'load_river_boat') {
        const cratesFromTrains = Math.max(0, Math.floor(sim.state.stats.cargoTrainsSent ?? 0)) * 3;
        return Math.max(tracked, sim.state.stats.cargoCratesLoadedTotal ?? 0, cratesFromTrains);
      }
      if (type === 'sell_farm_trade') {
        return Math.max(tracked, sim.state.stats.farmTradesDone ?? 0);
      }
      if (type === 'fulfill_owl_order') {
        return Math.max(tracked, sim.state.farmBarn?.ordersDelivered ?? 0);
      }
      return tracked;
    }
    return 0;
}

export function questsGetGardenContext(sim: ParkSimulation): Omit<GardenQuestContextOptions, 'excludeObjectives'> {
    const now = Date.now();
    let hasWorkshop = false;
    let hasPasture = false;
    for (const b of sim.state.buildings) {
      if (now < b.constructEndsAt || b.awaitingUnveil) continue;
      const it = getCatalogItem(b.itemId);
      if (!it) continue;
      if (it.isAnimalPasturePlot || it.isCreatureHabitat) hasPasture = true;
      if (questsGetWorkshopRecipesForBuilding(sim, it).length > 0) hasWorkshop = true;
    }
    const hasRiverBoat = Boolean(sim.state.supply?.cargoCrates?.length);
    return { hasWorkshop, hasPasture, hasRiverBoat };
}

export function questsEnsureGardenQuests(sim: ParkSimulation): QuestDef[] {
    const ctx = questsGetGardenContext(sim);
    if (!Array.isArray(sim.state.gardenQuests) || sim.state.gardenQuests.length === 0) {
      const startSeed = Math.max(0, Math.floor(sim.state.gardenQuestSeed ?? 0));
      sim.state.gardenQuests = createInitialGardenQuests(sim.state.level, ctx, startSeed);
      sim.state.gardenQuestSeed = startSeed + GARDEN_QUEST_SLOTS;
      return sim.state.gardenQuests;
    }
    while (sim.state.gardenQuests.length < GARDEN_QUEST_SLOTS) {
      const nextSeed = Math.max(0, Math.floor(sim.state.gardenQuestSeed ?? sim.state.gardenQuests.length));
      sim.state.gardenQuestSeed = nextSeed + 1;
      const activeObjectives = sim.state.gardenQuests.map((q) => q.objectiveType);
      sim.state.gardenQuests.push(
        createGardenQuest(sim.state.level, nextSeed, {
          ...ctx,
          excludeObjectives: activeObjectives,
        })
      );
    }
    return sim.state.gardenQuests;
}

export function questsEnsureGardenQuestDaily(
  sim: ParkSimulation,
  nowMs = Date.now()
): { dayKey: string; claimedCount: number } {
  const today = getVietnamCalendarKey(nowMs);
  const cur = sim.state.gardenQuestDaily;
  if (!cur || cur.dayKey !== today) {
    const fresh = { dayKey: today, claimedCount: 0 };
    sim.state.gardenQuestDaily = fresh;
    return fresh;
  }
  cur.claimedCount = Math.max(0, Math.floor(cur.claimedCount || 0));
  return cur;
}

export function questsGetGardenQuestSummary(sim: ParkSimulation, nowMs = Date.now()): {
    quests: QuestDef[];
    completedTotal: number;
    milestoneEvery: number;
    streakToChest: number;
    readyCount: number;
    dailyClaimed: number;
    dailyLimit: number;
    dailyRemaining: number;
    dailyLimitReached: boolean;
} {
    const quests = questsEnsureGardenQuests(sim);
    const daily = questsEnsureGardenQuestDaily(sim, nowMs);
    const completedTotal = Math.max(0, Math.floor(sim.state.gardenQuestsCompleted ?? 0));
    const streakToChest = completedTotal % GARDEN_QUEST_MILESTONE_EVERY;
    const rawReady = quests.filter((q) => q.completed && !q.claimed).length;
    const dailyClaimed = daily.claimedCount;
    const dailyRemaining = sim.state.sandboxMode
      ? GARDEN_QUEST_DAILY_LIMIT
      : Math.max(0, GARDEN_QUEST_DAILY_LIMIT - dailyClaimed);
    const dailyLimitReached = !sim.state.sandboxMode && dailyClaimed >= GARDEN_QUEST_DAILY_LIMIT;
    const readyCount = sim.state.sandboxMode ? rawReady : Math.min(rawReady, dailyRemaining);
    return {
      quests,
      completedTotal,
      milestoneEvery: GARDEN_QUEST_MILESTONE_EVERY,
      streakToChest,
      readyCount,
      dailyClaimed,
      dailyLimit: GARDEN_QUEST_DAILY_LIMIT,
      dailyRemaining,
      dailyLimitReached,
    };
}

export function questsRerollGardenQuest(
    sim: ParkSimulation,
    questId: string,
    nowMs = Date.now()
): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
      return { ok: false, msg: 'Chỉ có thể đổi Nhiệm Vụ Làm Vườn tại trang trại của bạn!' };
    }
    const daily = questsEnsureGardenQuestDaily(sim, nowMs);
    if (!sim.state.sandboxMode && daily.claimedCount >= GARDEN_QUEST_DAILY_LIMIT) {
      return {
        ok: false,
        msg: `Đã đạt giới hạn ${GARDEN_QUEST_DAILY_LIMIT}/${GARDEN_QUEST_DAILY_LIMIT} Nhiệm Vụ Làm Vườn hôm nay — làm mới lúc 00:00!`,
      };
    }
    const list = questsEnsureGardenQuests(sim);
    const idx = list.findIndex((q) => q.id === questId);
    if (idx === -1) return { ok: false, msg: 'Không tìm thấy nhiệm vụ làm vườn này!' };
    const cur = list[idx];
    if (cur.completed) {
      return { ok: false, msg: 'Nhiệm vụ này đã xong — hãy bấm Nhận thưởng để tự mở nhiệm vụ mới nhé!' };
    }
    if (!sim.state.sandboxMode && cur.rerollCooldownUntil && cur.rerollCooldownUntil > nowMs) {
      const waitSec = Math.max(1, Math.ceil((cur.rerollCooldownUntil - nowMs) / 1000));
      return { ok: false, msg: `Vui lòng chờ ${formatDurationCompactVi(waitSec)} trước khi đổi lại ô này!` };
    }
    const nextSeed = Math.max(0, Math.floor(sim.state.gardenQuestSeed ?? list.length)) + 1;
    sim.state.gardenQuestSeed = nextSeed;
    const exclude = list.map((q) => q.objectiveType);
    const replacement = createGardenQuest(sim.state.level, nextSeed, {
      ...questsGetGardenContext(sim),
      excludeObjectives: exclude,
    });
    replacement.rerollCooldownUntil = nowMs + GARDEN_QUEST_REROLL_COOLDOWN_MS;
    list[idx] = replacement;
    sim.audio.playClick();
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg: `↻ Đã đổi sang nhiệm vụ mới: ${replacement.title}!` };
}

export function questsRecordQuestProgress(sim: ParkSimulation, type: QuestObjectiveType, targetId: string | undefined, delta: number): void {
    if (delta > 0) {
      if (type === 'plant_crops') {
        sim.state.stats.cropsPlantedTotal = (sim.state.stats.cropsPlantedTotal ?? 0) + delta;
      } else if (type === 'harvest_pastures') {
        sim.state.stats.pasturesHarvestedTotal = (sim.state.stats.pasturesHarvestedTotal ?? 0) + delta;
      } else if (type === 'craft_workshop') {
        sim.state.stats.workshopBatchesCompleted = (sim.state.stats.workshopBatchesCompleted ?? 0) + delta;
      } else if (type === 'sell_farm_trade') {
        sim.state.stats.farmTradesDone = (sim.state.stats.farmTradesDone ?? 0) + delta;
      } else if (type === 'load_river_boat') {
        sim.state.stats.cargoCratesLoadedTotal = (sim.state.stats.cargoCratesLoadedTotal ?? 0) + delta;
      }
    }

    const storyRaw = STORY_QUESTS[sim.state.storyQuestIndex];
    if (storyRaw && storyRaw.objectiveType === type) {
      if (!storyRaw.targetId || storyRaw.targetId === targetId) {
        sim.state.storyQuestProgress[storyRaw.id] =
          (sim.state.storyQuestProgress[storyRaw.id] ?? 0) + delta;
      }
    }

    const gardenList = questsEnsureGardenQuests(sim);
    const gardenDaily = questsEnsureGardenQuestDaily(sim);
    const gardenCapped = !sim.state.sandboxMode && gardenDaily.claimedCount >= GARDEN_QUEST_DAILY_LIMIT;
    const trackedQuests = gardenCapped
      ? [...sim.state.owlQuests, ...sim.state.dailyQuests]
      : [...gardenList, ...sim.state.owlQuests, ...sim.state.dailyQuests];
    for (const q of trackedQuests) {
      if (q.claimed) continue;
      if (q.objectiveType === type && (!q.targetId || q.targetId === targetId)) {
        q.progress = Math.min(q.targetAmount, q.progress + delta);
        if (q.progress >= q.targetAmount) {
          q.completed = true;
        }
      }
    }
}

export function questsClaimQuest(sim: ParkSimulation, questId: string, nowMs = Date.now()): boolean {
    const gardenList = questsEnsureGardenQuests(sim);
    const gardenIdx = gardenList.findIndex((q) => q.id === questId && q.completed && !q.claimed);
    if (gardenIdx !== -1) {
      const daily = questsEnsureGardenQuestDaily(sim, nowMs);
      if (!sim.state.sandboxMode && daily.claimedCount >= GARDEN_QUEST_DAILY_LIMIT) {
        sim.onToast?.(
          `⏳ Bạn đã đạt giới hạn ${GARDEN_QUEST_DAILY_LIMIT}/${GARDEN_QUEST_DAILY_LIMIT} Nhiệm Vụ Làm Vườn hôm nay — làm mới lúc 00:00!`,
          '⏳'
        );
        return false;
      }
      daily.claimedCount += 1;
      const q = gardenList[gardenIdx];
      q.claimed = true;
      sim.state.galleons += q.rewardSickle;
      sim.state.finance.harvestRevenue += q.rewardSickle;
      sim.state.timeSand += q.rewardTimeSand;
      questsAddXp(sim, q.rewardXp);
      questsAddHarvestFeastPoints(sim, 8);
      const farmXp = Math.max(8, Math.round(q.rewardFarmXp ?? 10));
      const farmScoreOutcome = sim.recordFarmScoreAction('garden_quest', {
        pointsOverride: farmXp,
        labelOverrideVi: `Làm Vườn: ${q.title}`,
        nowMs,
      });

      const nextTotal = Math.max(0, Math.floor(sim.state.gardenQuestsCompleted ?? 0)) + 1;
      sim.state.gardenQuestsCompleted = nextTotal;
      let chestTag = '';
      if (nextTotal % GARDEN_QUEST_MILESTONE_EVERY === 0) {
        const chestSickle = Math.max(12, Math.round(14 + sim.state.level * 2.4));
        const chestStars = 2;
        sim.state.galleons += chestSickle;
        sim.state.finance.harvestRevenue += chestSickle;
        sim.state.timeSand += 1;
        if (sim.state.match3) {
          sim.state.match3.stars = Math.max(0, Math.floor(sim.state.match3.stars ?? 0)) + chestStars;
        }
        sim.state.morningDewPhials = Math.min(99, Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + 1);
        sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 2);
        sim.onRewardFly?.('sand', 1);
        sim.onRewardFly?.('stars', chestStars);
        chestTag = ` • 🎁 Rương Chuỗi ${nextTotal}: +${chestSickle} Sickle, +${chestStars} 🌟, +1 🧪 Sương Mai, +2 🌿 Phân Ủ & +1 ⏳ Cát!`;
      }

      const nextSeed = Math.max(0, Math.floor(sim.state.gardenQuestSeed ?? gardenList.length)) + 1;
      sim.state.gardenQuestSeed = nextSeed;
      const otherObjectives = gardenList
        .filter((_, i) => i !== gardenIdx)
        .map((x) => x.objectiveType);
      otherObjectives.push(q.objectiveType);
      gardenList[gardenIdx] = createGardenQuest(sim.state.level, nextSeed, {
        ...questsGetGardenContext(sim),
        excludeObjectives: otherObjectives,
      });

      sim.audio.playHarvestBubble();
      if (chestTag) sim.audio.playLevelUp();
      sim.onRewardFly?.('galleons', q.rewardSickle);
      if (q.rewardTimeSand > 0) sim.onRewardFly?.('sand', q.rewardTimeSand);
      const farmXpTag =
        farmScoreOutcome.xpAdded > 0 ? ` & +${farmScoreOutcome.xpAdded} Điểm Mùa Vụ` : '';
      sim.onToast?.(
        `🌾 Hoàn thành nhiệm vụ làm vườn! +${q.rewardSickle} Sickle, +${q.rewardXp} XP${farmXpTag}${chestTag}`,
        '🌾'
      );
      sim.saveToStorage();
      sim.onUiChange?.();
      return true;
    }

    const story = questsGetActiveStoryQuest(sim);
    if (story && story.id === questId && story.completed) {
      sim.state.galleons += story.rewardSickle;
      sim.state.finance.harvestRevenue += story.rewardSickle;
      sim.state.timeSand += story.rewardTimeSand;
      sim.state.storyClaimedIds.push(story.id);
      sim.state.storyQuestIndex += 1;
      questsAddXp(sim, story.rewardXp);
      sim.audio.playLevelUp();
      sim.onRewardFly?.('galleons', story.rewardSickle);
      if (story.rewardTimeSand > 0) sim.onRewardFly?.('sand', story.rewardTimeSand);
      sim.onToast?.(
        `Hoàn thành ${story.title}! Nhận +${story.rewardSickle} Sickle & +${story.rewardXp} XP!`,
        '🦉'
      );
      sim.saveToStorage();
      sim.onUiChange?.();
      return true;
    }

    const owlIdx = sim.state.owlQuests.findIndex((q) => q.id === questId && q.completed && !q.claimed);
    if (owlIdx !== -1) {
      const q = sim.state.owlQuests[owlIdx];
      q.claimed = true;
      sim.state.galleons += q.rewardSickle;
      sim.state.finance.harvestRevenue += q.rewardSickle;
      sim.state.timeSand += q.rewardTimeSand;
      questsAddXp(sim, q.rewardXp);
      sim.owlSeedCounter++;
      const canFeedCreatures = sim.state.buildings.some((b) => {
        const it = getCatalogItem(b.itemId);
        return Boolean((it?.isCreatureHabitat || it?.isAnimalPasturePlot) && Date.now() >= b.constructEndsAt && !b.awaitingUnveil);
      });
      const canUpgradeStar =
        sim.state.match3.stars > 0 &&
        sim.state.buildings.some((b) => b.stars < 5 && Date.now() >= b.constructEndsAt && !b.awaitingUnveil);
      sim.state.owlQuests[owlIdx] = createOwlOrderQuest(sim.state.level, sim.owlSeedCounter, {
        canFeedCreatures,
        canUpgradeStar,
      });
      sim.audio.playHarvestBubble();
      sim.onRewardFly?.('galleons', q.rewardSickle);
      if (q.rewardTimeSand > 0) sim.onRewardFly?.('sand', q.rewardTimeSand);
      sim.onToast?.(`Đã giao thư Cú! +${q.rewardSickle} Sickle & +${q.rewardXp} XP`, '✉️');
      sim.saveToStorage();
      sim.onUiChange?.();
      return true;
    }

    const daily = sim.state.dailyQuests.find((q) => q.id === questId && q.completed && !q.claimed);
    if (daily) {
      daily.claimed = true;
      sim.state.galleons += daily.rewardSickle;
      sim.state.finance.harvestRevenue += daily.rewardSickle;
      sim.state.timeSand += daily.rewardTimeSand;
      questsAddXp(sim, daily.rewardXp);
      if (daily.rewardFarmXp && daily.rewardFarmXp > 0) {
        sim.recordFarmScoreAction('garden_quest', {
          pointsOverride: daily.rewardFarmXp,
          labelOverrideVi: 'Nhiệm Vụ Làm Vườn Hàng Ngày',
          nowMs,
        });
      }
      sim.audio.playSpell();
      sim.onRewardFly?.('galleons', daily.rewardSickle);
      if (daily.rewardTimeSand > 0) sim.onRewardFly?.('sand', daily.rewardTimeSand);
      sim.onToast?.(`Nhận thưởng Nhiệm Vụ Hàng Ngày! +${daily.rewardSickle} Sickle`, '📰');
      sim.saveToStorage();
      sim.onUiChange?.();
      return true;
    }

    return false;
}

export interface ClaimAllReadyQuestsResult {
  claimedCount: number;
  totalSickle: number;
  totalXp: number;
  totalSand: number;
  totalStars: number;
  totalFarmXp: number;
  gardenChestsEarned: number;
}

export function questsClaimAllReadyQuests(sim: ParkSimulation, nowMs = Date.now()): ClaimAllReadyQuestsResult {
  const empty: ClaimAllReadyQuestsResult = {
    claimedCount: 0,
    totalSickle: 0,
    totalXp: 0,
    totalSand: 0,
    totalStars: 0,
    totalFarmXp: 0,
    gardenChestsEarned: 0,
  };
  if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) return empty;

  let claimedCount = 0;
  let totalSickle = 0;
  let totalXp = 0;
  let totalSand = 0;
  let totalStars = 0;
  let totalFarmXp = 0;
  let gardenChestsEarned = 0;

  // 1) Toàn bộ Nhiệm Vụ Làm Vườn Liên Hoàn đã xong (tối đa trong hạn mức 15/ngày VN) -> nhận thưởng & tự làm mới ngay
  const gardenList = questsEnsureGardenQuests(sim);
  const gardenDaily = questsEnsureGardenQuestDaily(sim, nowMs);
  for (let idx = 0; idx < gardenList.length; idx++) {
    if (!sim.state.sandboxMode && gardenDaily.claimedCount >= GARDEN_QUEST_DAILY_LIMIT) break;
    const q = gardenList[idx];
    if (!q.completed || q.claimed) continue;
    gardenDaily.claimedCount += 1;
    q.claimed = true;
    claimedCount++;
    sim.state.galleons += q.rewardSickle;
    sim.state.finance.harvestRevenue += q.rewardSickle;
    sim.state.timeSand += q.rewardTimeSand;
    totalSickle += q.rewardSickle;
    totalSand += q.rewardTimeSand;
    totalXp += q.rewardXp;
    questsAddHarvestFeastPoints(sim, 8);

    const farmXp = Math.max(8, Math.round(q.rewardFarmXp ?? 10));
    const farmOutcome = sim.recordFarmScoreAction('garden_quest', {
      pointsOverride: farmXp,
      labelOverrideVi: `Làm Vườn: ${q.title}`,
      silentToast: true,
      nowMs,
    });
    totalFarmXp += farmOutcome.xpAdded;
    if (farmOutcome.milestonesClearedDelta > 0) {
      totalSickle += farmOutcome.rewardSickle;
      totalSand += farmOutcome.rewardSand;
      totalStars += farmOutcome.rewardStars;
    }

    const nextTotal = Math.max(0, Math.floor(sim.state.gardenQuestsCompleted ?? 0)) + 1;
    sim.state.gardenQuestsCompleted = nextTotal;
    if (nextTotal % GARDEN_QUEST_MILESTONE_EVERY === 0) {
      const chestSickle = Math.max(12, Math.round(14 + sim.state.level * 2.4));
      const chestStars = 2;
      sim.state.galleons += chestSickle;
      sim.state.finance.harvestRevenue += chestSickle;
      sim.state.timeSand += 1;
      if (sim.state.match3) {
        sim.state.match3.stars = Math.max(0, Math.floor(sim.state.match3.stars ?? 0)) + chestStars;
      }
      sim.state.morningDewPhials = Math.min(99, Math.max(0, Math.floor(sim.state.morningDewPhials ?? 0)) + 1);
      sim.state.herbalCompost = Math.min(99999, Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 2);
      totalSickle += chestSickle;
      totalSand += 1;
      totalStars += chestStars;
      gardenChestsEarned++;
    }

    const nextSeed = Math.max(0, Math.floor(sim.state.gardenQuestSeed ?? gardenList.length)) + 1;
    sim.state.gardenQuestSeed = nextSeed;
    const otherObjectives = gardenList
      .filter((_, i) => i !== idx)
      .map((x) => x.objectiveType);
    otherObjectives.push(q.objectiveType);
    gardenList[idx] = createGardenQuest(sim.state.level, nextSeed, {
      ...questsGetGardenContext(sim),
      excludeObjectives: otherObjectives,
    });
  }

  // 2) Nhiệm Vụ Cốt Truyện đang hiển thị (nếu đã hoàn thành)
  const story = questsGetActiveStoryQuest(sim);
  if (story && story.completed) {
    claimedCount++;
    sim.state.galleons += story.rewardSickle;
    sim.state.finance.harvestRevenue += story.rewardSickle;
    sim.state.timeSand += story.rewardTimeSand;
    sim.state.storyClaimedIds.push(story.id);
    sim.state.storyQuestIndex += 1;
    totalSickle += story.rewardSickle;
    totalSand += story.rewardTimeSand;
    totalXp += story.rewardXp;
  }

  // 3) Toàn bộ Nhiệm Vụ Thư Cú đã xong -> nhận thưởng & tự làm mới ngay
  const owlNow = Date.now();
  const canFeedForOwl = sim.state.buildings.some((b) => {
    const it = getCatalogItem(b.itemId);
    return Boolean((it?.isCreatureHabitat || it?.isAnimalPasturePlot) && owlNow >= b.constructEndsAt && !b.awaitingUnveil);
  });
  const canUpgradeForOwl =
    sim.state.match3.stars > 0 &&
    sim.state.buildings.some((b) => b.stars < 5 && owlNow >= b.constructEndsAt && !b.awaitingUnveil);
  for (let idx = 0; idx < sim.state.owlQuests.length; idx++) {
    const oq = sim.state.owlQuests[idx];
    if (!oq.completed || oq.claimed) continue;
    oq.claimed = true;
    claimedCount++;
    sim.state.galleons += oq.rewardSickle;
    sim.state.finance.harvestRevenue += oq.rewardSickle;
    sim.state.timeSand += oq.rewardTimeSand;
    totalSickle += oq.rewardSickle;
    totalSand += oq.rewardTimeSand;
    totalXp += oq.rewardXp;
    sim.owlSeedCounter++;
    sim.state.owlQuests[idx] = createOwlOrderQuest(sim.state.level, sim.owlSeedCounter, {
      canFeedCreatures: canFeedForOwl,
      canUpgradeStar: canUpgradeForOwl,
    });
  }

  // 4) Toàn bộ Nhiệm Vụ Hàng Ngày đã xong
  for (const daily of sim.state.dailyQuests) {
    if (!daily.completed || daily.claimed) continue;
    daily.claimed = true;
    claimedCount++;
    sim.state.galleons += daily.rewardSickle;
    sim.state.finance.harvestRevenue += daily.rewardSickle;
    sim.state.timeSand += daily.rewardTimeSand;
    totalSickle += daily.rewardSickle;
    totalSand += daily.rewardTimeSand;
    totalXp += daily.rewardXp;
    if (daily.rewardFarmXp && daily.rewardFarmXp > 0) {
      const farmOutcome = sim.recordFarmScoreAction('garden_quest', {
        pointsOverride: daily.rewardFarmXp,
        labelOverrideVi: 'Nhiệm Vụ Làm Vườn Hàng Ngày',
        silentToast: true,
        nowMs,
      });
      totalFarmXp += farmOutcome.xpAdded;
      if (farmOutcome.milestonesClearedDelta > 0) {
        totalSickle += farmOutcome.rewardSickle;
        totalSand += farmOutcome.rewardSand;
        totalStars += farmOutcome.rewardStars;
      }
    }
  }

  if (claimedCount === 0) return empty;

  if (totalXp > 0) {
    questsAddXp(sim, totalXp);
  }
  if (claimedCount >= 2 || gardenChestsEarned > 0 || totalStars > 0) {
    sim.audio.playLevelUp();
  } else {
    sim.audio.playHarvestBubble();
  }
  if (totalSickle > 0) sim.onRewardFly?.('galleons', totalSickle);
  if (totalStars > 0) sim.onRewardFly?.('stars', totalStars);
  if (totalSand > 0) sim.onRewardFly?.('sand', totalSand);

  const parts: string[] = [];
  if (totalSickle > 0) parts.push(`+${totalSickle} Sickle`);
  if (totalXp > 0) parts.push(`+${totalXp} XP`);
  if (totalStars > 0) parts.push(`+${totalStars} 🌟`);
  if (totalSand > 0) parts.push(`+${totalSand} ⏳`);
  if (totalFarmXp > 0) parts.push(`+${totalFarmXp} 🌾 Mùa vụ`);
  if (gardenChestsEarned > 0) parts.push(`🎁 ${gardenChestsEarned} Rương Chuỗi`);
  sim.onToast?.(`🎁 Nhận trọn ${claimedCount} nhiệm vụ: ${parts.join(' · ')}!`, '🎁');

  sim.saveToStorage();
  sim.onUiChange?.();
  return {
    claimedCount,
    totalSickle,
    totalXp,
    totalSand,
    totalStars,
    totalFarmXp,
    gardenChestsEarned,
  };
}

export type StoryAutoActionKind =
  | 'claim_free'
  | 'auto_paths'
  | 'auto_build'
  | 'auto_unlock_zone'
  | 'open_match3'
  | 'go_workshop'
  | 'go_farm'
  | 'go_pasture'
  | 'open_orders'
  | 'open_cargo'
  | 'open_stand'
  | 'open_fishing'
  | 'open_mine'
  | 'go_upgrade'
  | 'none';

export type StoryStepActionReason =
  | 'missing_stars'
  | 'missing_gold'
  | 'locked_level'
  | 'no_space'
  | 'open_match3'
  | 'go_workshop'
  | 'go_farm'
  | 'go_pasture'
  | 'open_orders'
  | 'open_cargo'
  | 'open_stand'
  | 'open_fishing'
  | 'open_mine'
  | 'go_upgrade';

function resolveNonBuildStoryAction(objectiveType: QuestObjectiveType): {
  kind: Exclude<StoryAutoActionKind, 'claim_free' | 'auto_paths' | 'auto_build' | 'auto_unlock_zone' | 'none'>;
  shortLabel: string;
  longLabel: string;
} {
  if (objectiveType === 'craft_workshop') {
    return {
      kind: 'go_workshop',
      shortLabel: '🥧 Tới Lò Bánh / Xưởng',
      longLabel: '🥧 Mở Lò Bánh Bà Molly hoặc Vạc Chế Biến để hoàn thành mẻ bánh nhiệm vụ!',
    };
  }
  if (
    objectiveType === 'plant_crops' ||
    objectiveType === 'harvest_crops' ||
    objectiveType === 'water_crops' ||
    objectiveType === 'harvest_mutation' ||
    objectiveType === 'harvest_giant'
  ) {
    return {
      kind: 'go_farm',
      shortLabel: '🌱 Tới Ruộng Canh Tác',
      longLabel: '🌱 Dẫn tới thửa ruộng Hang Sóc để gieo trồng, tưới phép và thu hoạch!',
    };
  }
  if (objectiveType === 'harvest_pastures' || objectiveType === 'feed_creatures') {
    return {
      kind: 'go_pasture',
      shortLabel: '🐾 Tới Đồng Cỏ Chăn Thả',
      longLabel: '🐾 Dẫn tới Đồng Cỏ & Chuồng Thú để cho ăn và thu sản vật!',
    };
  }
  if (objectiveType === 'fulfill_owl_order' || objectiveType === 'serve_butterbeer') {
    return {
      kind: 'open_orders',
      shortLabel: '🦉 Mở Đơn Hàng Cú',
      longLabel: '🦉 Mở bảng Đơn Hàng Cú Đưa Thư để giao đơn hoàn thành nhiệm vụ!',
    };
  }
  if (objectiveType === 'load_river_boat') {
    return {
      kind: 'open_cargo',
      shortLabel: '📦 Mở Bến Tàu Hàng',
      longLabel: '📦 Mở Bến Tàu Hàng / Hogwarts Express để chất kiện hàng!',
    };
  }
  if (objectiveType === 'sell_farm_trade' || objectiveType === 'harvest_galleons') {
    return {
      kind: 'open_stand',
      shortLabel: '🪙 Mở Sạp Đầu Ngõ',
      longLabel: '🪙 Mở Sạp Đầu Ngõ & Chợ Phiên để giao thương và gom Sickle!',
    };
  }
  if (objectiveType === 'catch_fish') {
    return {
      kind: 'open_fishing',
      shortLabel: '🐟 Mở Bến Câu Cá',
      longLabel: '🐟 Mở Bến Câu Ao – Hồ – Biển Cornish để săn cá nhiệm vụ!',
    };
  }
  if (
    objectiveType === 'mine_ore' ||
    objectiveType === 'upgrade_tool' ||
    objectiveType === 'ship_goods' ||
    objectiveType === 'goddess_offering' ||
    objectiveType === 'win_contest'
  ) {
    return {
      kind: 'open_mine',
      shortLabel: '⛏ Mở Hầm Mỏ & Lò Rèn',
      longLabel: '⛏ Mở Hầm Mỏ, Lò Rèn, Thùng Xuất Hàng & Hội Thi Mùa Vụ!',
    };
  }
  if (objectiveType === 'upgrade_star') {
    return {
      kind: 'go_upgrade',
      shortLabel: '⭐ Nâng Sao Công Trình',
      longLabel: '⭐ Chọn một công trình trên bản đồ để nâng bậc Sao ★!',
    };
  }
  return {
    kind: 'open_match3',
    shortLabel: '🧩 Giải Đố Tăng Cấp',
    longLabel: '🧩 Chơi Khảo Thí Pháp Thuật để tăng Cấp Giải Đố & nhận Sao Phép Thuật!',
  };
}

export function questsGetStoryAutoActionPreview(sim: ParkSimulation): {
    kind: StoryAutoActionKind;
    shortLabel: string;
    longLabel: string;
    starCost: number;
    goldCost: number;
  } {
    const story = questsGetActiveStoryQuest(sim);
    if (!story) {
      return { kind: 'none', shortLabel: '', longLabel: '', starCost: 0, goldCost: 0 };
    }
    if (story.completed) {
      return {
        kind: 'claim_free',
        shortLabel: `🎁 Nhận +${story.rewardSickle} Sickle`,
        longLabel: '🎁 Nhận Phần Thưởng Nhiệm Vụ Cốt Truyện!',
        starCost: 0,
        goldCost: 0,
      };
    }
    if (story.objectiveType === 'place_paths') {
      const needed = Math.max(1, story.targetAmount - story.progress);
      const pathItem = getCatalogItem('path_cobble');
      const unitGold = pathItem?.cost ?? 1000;
      const totalGold = needed * unitGold;
      return {
        kind: 'auto_paths',
        shortLabel: `🔨 Lát Ngay (${totalGold} Sickle)`,
        longLabel: `🔨 Lát Tự Động ${needed} ô Đường Đá (${totalGold} Sickle) & Hoàn Tất Ngay!`,
        starCost: 0,
        goldCost: totalGold,
      };
    }
    if (story.objectiveType === 'unlock_zone' && story.targetId) {
      const z = getZoneById(story.targetId as ZoneId);
      const zStars = getZonePuzzleStarCost(z);
      const curStars = sim.state.match3?.stars ?? 0;
      if (!sim.state.sandboxMode && sim.state.level < z.unlockLevel) {
        return {
          kind: 'open_match3',
          shortLabel: `🔒 Mở ở Cấp ${z.unlockLevel}`,
          longLabel: `🔒 Cần đạt Cấp Giải Đố ${z.unlockLevel} để mở "${z.name}" — Bấm nút ▶️ góc phải chơi Giải Đố tăng cấp!`,
          starCost: zStars,
          goldCost: z.unlockCost,
        };
      }
      if (!sim.state.sandboxMode && zStars > 0 && curStars < zStars) {
        return {
          kind: 'auto_unlock_zone',
          shortLabel: `🌟 Cần ${zStars} Sao (${curStars}/${zStars}🌟)`,
          longLabel: `🌟 Cần thêm ${zStars - curStars} Sao Phép Thuật (${curStars}/${zStars} 🌟) để phá phong ấn "${z.name}"!`,
          starCost: zStars,
          goldCost: z.unlockCost,
        };
      }
      return {
        kind: 'auto_unlock_zone',
        shortLabel:
          z.unlockCost > 0
            ? `🔓 Mở Khu (${zStars} 🌟 + ${z.unlockCost} Sickle)`
            : `🔓 Mở Khu (${zStars} 🌟)`,
        longLabel: `🔓 Phá Phong Ấn "${z.name}" & Nhận Thưởng!`,
        starCost: zStars,
        goldCost: z.unlockCost,
      };
    }
    if (story.objectiveType === 'build_item' && story.targetId) {
      const item = getCatalogItem(story.targetId);
      if (item) {
        const starCost = sim.getEffectiveItemStarCost(item);
        const effStar = starCost > 0 ? starCost : 0;
        const effGold = starCost > 0 ? 0 : item.cost;
        const curStars = sim.state.match3?.stars ?? 0;
        if (!sim.isCatalogItemUnlocked(item)) {
          return {
            kind: 'open_match3',
            shortLabel: `🔒 Mở ở Cấp ${item.unlockLevel}`,
            longLabel: `🔒 Bản vẽ "${item.name}" mở ở Cấp Giải Đố ${item.unlockLevel} (hoặc khi tích đủ ${effStar} 🌟 Sao) — Bấm nút ▶️ góc phải chơi Giải Đố!`,
            starCost: effStar,
            goldCost: effGold,
          };
        }
        if (!sim.state.sandboxMode && effStar > 0 && curStars < effStar) {
          return {
            kind: 'auto_build',
            shortLabel: `🌟 Cần ${effStar} Sao (${curStars}/${effStar}🌟)`,
            longLabel: `🌟 Cần thêm ${effStar - curStars} Sao Phép Thuật (${curStars}/${effStar} 🌟) để khởi công "${item.name}"!`,
            starCost: effStar,
            goldCost: effGold,
          };
        }
        return {
          kind: 'auto_build',
          shortLabel:
            effGold > 0
              ? effStar > 0
                ? `🌟 Xây (${effStar}🌟 + ${effGold}🪙)`
                : `🔨 Xây Ngay (${effGold.toLocaleString('vi-VN')}🪙)`
              : `🌟 Xây Ngay (${effStar} 🌟)`,
          longLabel:
            effGold > 0
              ? `🔨 Xây Tự Động "${item.name}" (${effGold.toLocaleString('vi-VN')}🪙) & Nhận Thưởng!`
              : `🌟 Dùng ${effStar} Sao Khởi Công "${item.name}" & Nhận Thưởng!`,
          starCost: effStar,
          goldCost: effGold,
        };
      }
    }
    const routed = resolveNonBuildStoryAction(story.objectiveType);
    return {
      kind: routed.kind,
      shortLabel: routed.shortLabel,
      longLabel: routed.longLabel,
      starCost: 0,
      goldCost: 0,
    };
}

export function questsCompleteStoryStepWithStar(sim: ParkSimulation): {
    ok: boolean;
    msg: string;
    reason?: StoryStepActionReason;
    placedGx?: number;
    placedGy?: number;
    targetUid?: string;
  } {
    const story = questsGetActiveStoryQuest(sim);
    if (!story) {
      return { ok: false, msg: 'Bạn đã hoàn thành trọn vẹn toàn bộ Cốt Truyện Công Viên!' };
    }

    // 0. Already completed naturally -> claim for FREE (0 Stars wasted)!
    if (story.completed) {
      questsClaimQuest(sim, story.id);
      return { ok: true, msg: `🎁 Đã nhận thưởng "${story.title}"!` };
    }

    // 1. Auto-lay cobblestone paths (`place_paths`) using Gold only (0 Magic Stars burned!)
    if (story.objectiveType === 'place_paths') {
      const needed = Math.max(1, story.targetAmount - story.progress);
      const pathItem = getCatalogItem('path_cobble');
      const unitGold = pathItem?.cost ?? 1000;
      if (!sim.state.sandboxMode && sim.state.galleons < unitGold) {
        return {
          ok: false,
          reason: 'missing_gold',
          msg: `Cần ít nhất ${unitGold} 🪙 Sickle để lát Đường Đá tự động!`,
        };
      }
      const unlockedSet = new Set(sim.state.unlockedZones);
      let laid = 0;
      let lastGx = 7;
      let lastGy = 17;
      const seedTiles =
        sim.connectedPathTiles.size > 0 ? sim.connectedPathTiles : new Set<string>(['18,22', '7,17']);

      while (laid < needed) {
        if (!sim.state.sandboxMode && sim.state.galleons < unitGold) break;
        let bestTile: [number, number] | null = null;
        let bestScore = -9999;
        for (const pk of seedTiles) {
          const [px, py] = pk.split(',').map(Number);
          for (const [dx, dy] of [
            [1, 0],
            [0, 1],
            [0, -1],
            [-1, 0],
          ]) {
            const nx = px + dx;
            const ny = py + dy;
            const cell = sim.grid[ny]?.[nx];
            if (!cell || (!sim.state.sandboxMode && !unlockedSet.has(cell.zoneId))) continue;
            if (cell.path !== 'none' || cell.buildingUid || cell.coasterTrack) continue;
            // Prefer extending the main Hogsmeade avenue (y = 17..18) eastward cleanly
            const sc = (ny === 17 ? 50 : ny === 18 ? 35 : 10) + nx * 2;
            if (sc > bestScore) {
              bestScore = sc;
              bestTile = [nx, ny];
            }
          }
        }
        if (!bestTile) break;
        const [tx, ty] = bestTile;
        if (!sim.state.sandboxMode) {
          sim.state.galleons -= unitGold;
        }
        sim.grid[ty][tx].path = 'cobble';
        sim.state.tileOverrides[`${tx},${ty}`] = {
          ...sim.state.tileOverrides[`${tx},${ty}`],
          path: 'cobble',
        };
        sim.connectedPathTiles.add(`${tx},${ty}`);
        seedTiles.add(`${tx},${ty}`);
        sim.state.stats.pathsPlaced += 1;
        questsRecordQuestProgress(sim, 'place_paths', 'path_cobble', 1);
        sim.spawnFloatingText(tx, ty, '🌟 Lát đá!', '#fde047');
        lastGx = tx;
        lastGy = ty;
        laid++;
      }

      if (laid === 0) {
        return {
          ok: false,
          reason: 'no_space',
          msg: 'Không tìm thấy ô trống hợp lệ để lát thêm Đường Đá!',
        };
      }

      sim.recomputeAllCoastersAndBiomes();
      const claimed = questsClaimQuest(sim, story.id);
      if (claimed) sim.launchFireworksShow(4);
      const msg = claimed
        ? `🪨 Đã lát tự động ${laid} ô Đường Đá & hoàn thành "${story.title}" (+${story.rewardSickle} Sickle)!`
        : `🪨 Đã lát thêm ${laid} ô Đường Đá cho "${story.title}"!`;
      sim.onToast?.(msg, '🪨');
      return { ok: true, msg, placedGx: lastGx, placedGy: lastGy };
    }

    // 2. Unlock fogged zone (`unlock_zone`) cleanly respecting level, Star, and Gold costs!
    if (story.objectiveType === 'unlock_zone' && story.targetId) {
      const z = getZoneById(story.targetId as ZoneId);
      const zStars = getZonePuzzleStarCost(z);
      if (!sim.state.sandboxMode && sim.state.level < z.unlockLevel) {
        return {
          ok: false,
          reason: 'locked_level',
          msg: `🔒 Cần đạt Cấp Giải Đố ${z.unlockLevel} để mở "${z.name}" — Hãy thắng các màn Khảo Thí Pháp Thuật mới để tăng cấp!`,
        };
      }
      if (!sim.state.sandboxMode && sim.state.match3.stars < zStars) {
        return {
          ok: false,
          reason: 'missing_stars',
          msg: `Cần ${zStars} 🌟 Sao Phép Thuật để phá phong ấn "${z.name}" — Vào Màn ${sim.state.match3.currentLevel} ngay!`,
        };
      }
      if (!sim.state.sandboxMode && sim.state.galleons < z.unlockCost) {
        return {
          ok: false,
          reason: 'missing_gold',
          msg: `Cần ${z.unlockCost.toLocaleString('vi-VN')} 🪙 Sickle để phá phong ấn "${z.name}"!`,
        };
      }
      const uRes = sim.unlockZone(z.id);
      if (!uRes.ok) {
        return { ok: false, msg: uRes.msg };
      }
      sim.bridgeZoneWithCobblePath(z.id);
      questsClaimQuest(sim, story.id);
      sim.launchFireworksShow(6);
      const cx = (z.x1 + z.x2) * 0.5;
      const cy = (z.y1 + z.y2) * 0.5;
      return {
        ok: true,
        msg: `🗺️ Đã phá phong ấn "${z.name}" & nhận thưởng "${story.title}" (+${story.rewardSickle} Sickle)!`,
        placedGx: cx,
        placedGy: cy,
      };
    }

    // 3. Auto-construct Story Building (`build_item`) right onto the park map!
    if (story.objectiveType === 'build_item' && story.targetId) {
      const item = getCatalogItem(story.targetId);
      if (!item) {
        return { ok: false, msg: 'Không tìm thấy công trình nhiệm vụ.' };
      }
      if (!sim.isCatalogItemUnlocked(item)) {
        return {
          ok: false,
          reason: 'locked_level',
          msg: `🔒 "${item.name}" mở khóa ở Cấp Giải Đố ${item.unlockLevel} — Hãy thắng các màn Khảo Thí Pháp Thuật mới để tăng cấp & tích Sao!`,
        };
      }

      const effectiveStars = sim.getEffectiveItemStarCost(item);
      if (!sim.state.sandboxMode && effectiveStars > 0 && sim.state.match3.stars < effectiveStars) {
        return {
          ok: false,
          reason: 'missing_stars',
          msg: `Cần ${effectiveStars} 🌟 Sao Phép Thuật để kiến tạo "${item.name}" — Hãy chơi Giải Đố nhận thêm Sao!`,
        };
      }
      if (!sim.state.sandboxMode && effectiveStars === 0 && sim.state.galleons < item.cost) {
        return {
          ok: false,
          reason: 'missing_gold',
          msg: `Cần ${item.cost.toLocaleString('vi-VN')} 🪙 Sickle để xây "${item.name}"!`,
        };
      }

      const neededCount = Math.max(1, story.targetAmount - story.progress);
      let placedCount = 0;
      let lastSpot: { gx: number; gy: number } | null = null;
      while (placedCount < neededCount) {
        const nextStars = sim.getEffectiveItemStarCost(item);
        if (!sim.state.sandboxMode) {
          if (nextStars > 0 && sim.state.match3.stars < nextStars) break;
          if (nextStars === 0 && sim.state.galleons < item.cost) break;
        }
        const spot = sim.findSmartSpotForStoryBuilding(item);
        if (!spot) break;
        if (!sim.placeItem(item, spot.gx, spot.gy, 0)) break;
        lastSpot = spot;
        placedCount++;
      }

      if (placedCount === 0 || !lastSpot) {
        return {
          ok: false,
          reason: 'no_space',
          msg: `Chưa có ô đất trống phù hợp cạnh đường đi để đặt "${item.name}" — Hãy mở thêm khu đất mới hoặc dọn chỗ nhé!`,
        };
      }

      const built = sim.state.buildings[sim.state.buildings.length - 1];
      const waitSec =
        built && built.constructEndsAt > Date.now()
          ? Math.ceil((built.constructEndsAt - Date.now()) / 1000)
          : 0;
      const waitTag = waitSec > 0 ? ` (⏳ hoàn tất sau ${formatDurationCompactVi(waitSec)} thực tế)` : '';

      const claimed = questsClaimQuest(sim, story.id);
      if (claimed) sim.launchFireworksShow(4);
      const msg = claimed
        ? `🔨 Đã khởi công "${item.name}"${waitTag} & hoàn thành "${story.title}" (+${story.rewardSickle} Sickle)!`
        : `🔨 Đã đặt ${placedCount} "${item.name}"${waitTag} cho nhiệm vụ "${story.title}"!`;
      sim.onToast?.(msg, '🔨');
      return {
        ok: true,
        msg,
        placedGx: lastSpot.gx + item.width * 0.5,
        placedGy: lastSpot.gy + item.height * 0.5,
      };
    }

    const routed = resolveNonBuildStoryAction(story.objectiveType);
    const nowNav = Date.now();
    let targetUid: string | undefined;
    let placedGx: number | undefined;
    let placedGy: number | undefined;

    if (routed.kind === 'go_workshop') {
      const ws =
        sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery' && nowNav >= b.constructEndsAt && !b.awaitingUnveil) ??
        sim.state.buildings.find((b) => {
          const it = getCatalogItem(b.itemId);
          return Boolean(it?.workshopGroupId && nowNav >= b.constructEndsAt && !b.awaitingUnveil);
        }) ??
        sim.state.buildings.find((b) => {
          const it = getCatalogItem(b.itemId);
          return Boolean(it?.workshopGroupId && nowNav >= b.constructEndsAt);
        });
      if (ws) {
        const it = getCatalogItem(ws.itemId);
        targetUid = ws.uid;
        placedGx = ws.gx + (it?.width ?? 2) * 0.5;
        placedGy = ws.gy + (it?.height ?? 2) * 0.5;
      }
    } else if (routed.kind === 'go_farm') {
      const plot =
        sim.state.buildings.find((b) => Boolean(getCatalogItem(b.itemId)?.isFarmlandPlot) && !b.cropId) ??
        sim.state.buildings.find((b) => Boolean(getCatalogItem(b.itemId)?.isFarmlandPlot));
      if (plot) {
        targetUid = plot.uid;
        placedGx = plot.gx + 1;
        placedGy = plot.gy + 1;
      }
    } else if (routed.kind === 'go_pasture') {
      const pasture =
        sim.state.buildings.find((b) => {
          const it = getCatalogItem(b.itemId);
          return Boolean(it?.isAnimalPasturePlot && nowNav >= b.constructEndsAt && !b.awaitingUnveil);
        }) ??
        sim.state.buildings.find((b) => {
          const it = getCatalogItem(b.itemId);
          return Boolean(it?.isAnimalPasturePlot && nowNav >= b.constructEndsAt);
        });
      if (pasture) {
        const it = getCatalogItem(pasture.itemId);
        targetUid = pasture.uid;
        placedGx = pasture.gx + (it?.width ?? 2) * 0.5;
        placedGy = pasture.gy + (it?.height ?? 2) * 0.5;
      }
    } else if (routed.kind === 'go_upgrade') {
      const up = sim.state.buildings.find((b) => b.stars < 5 && nowNav >= b.constructEndsAt && !b.awaitingUnveil);
      if (up) {
        const it = getCatalogItem(up.itemId);
        targetUid = up.uid;
        placedGx = up.gx + (it?.width ?? 2) * 0.5;
        placedGy = up.gy + (it?.height ?? 2) * 0.5;
      }
    }

    return {
      ok: false,
      reason: routed.kind,
      msg: routed.longLabel,
      placedGx,
      placedGy,
      targetUid,
    };
}

export function questsClaimOwlPostDelivery(sim: ParkSimulation, gx: number, gy: number): void {
    const gold = Math.round(28 + Math.min(60, sim.state.level * 2.5));
    const xp = Math.round(8 + Math.min(24, sim.state.level * 1.2));
    if (!sim.state.sandboxMode) {
      sim.state.galleons += gold;
      sim.state.finance.harvestRevenue += gold;
    }
    questsAddXp(sim, xp);
    sim.audio.playOwlHoot(0.036);
    sim.audio.playCardFound();
    sim.onRewardFly?.('galleons', gold, gx, gy);
    sim.spawnFloatingText(gx, gy, `🦉 Bưu kiện Cú +${gold} Sickle +${xp}⭐`, '#fde047');
    sim.onToast?.(
      `🦉 Cú Tuyết vừa chuyển phát bưu kiện ấm áp từ Hogsmeade (+${gold} Sickle, +${xp} XP)!`,
      '🦉'
    );
    sim.saveToStorage();
    sim.onUiChange?.();
}

export function questsGetWorkshopRecipesForBuilding(sim: ParkSimulation, item: CatalogItem): FarmWorkshopRecipe[] {
    if (!item.workshopGroupId) return [];
    return FARM_WORKSHOP_RECIPES.filter((r) => r.workshopGroupId === item.workshopGroupId);
}

export function questsComputeWorkshopRecipeDurationMs(
  sim: ParkSimulation,
  b: PlacedBuilding,
  item: CatalogItem,
  recipe: FarmWorkshopRecipe,
  now = Date.now()
): number {
  if (sim.state.sandboxMode) return 3000;
  const curQueue = b.workshopQueue ?? [];
  const starSpeed = getWorkshopStarSpeedMultiplier(b.stars);
  const masteryInfo = getWorkshopMasteryInfo(
    item.workshopGroupId ? (sim.state.workshopMastery?.[item.workshopGroupId] ?? 0) : 0
  );
  const stormSpeedMult = sim.getCurrentWeather(now).kind === 'storm' ? 0.85 : 1.0;
  const apiarySpeedMult =
    item.workshopGroupId === 'cider_apiary'
      ? computeApiaryPollinationInfo(sim, b.uid).speedMult
      : 1.0;
  const seasonWorkshopMult = getSeasonWorkshopSpeedMult(sim, item.workshopGroupId);
  const feastWorkshopMult = getHarvestFeastActivePerks(sim).workshopSpeedMult;
  const slotOrder = (b.harvestCycleCount ?? 0) + (b.readyFarmGoods?.length ?? 0) + curQueue.length;
  const baseCraftSec = computeEconomicCycleSeconds(slotOrder, recipe.craftSec);
  return Math.max(
    5000,
    Math.round(
      baseCraftSec *
        starSpeed *
        masteryInfo.speedMult *
        stormSpeedMult *
        apiarySpeedMult *
        seasonWorkshopMult *
        feastWorkshopMult *
        1000
    )
  );
}

export function questsGetWorkshopRecipeDurationSec(
  sim: ParkSimulation,
  uid: string,
  recipeId: string,
  now = Date.now()
): number {
  const b = sim.state.buildings.find((x) => x.uid === uid);
  if (!b) {
    const fallback = FARM_WORKSHOP_RECIPES.find((r) => r.id === recipeId);
    return fallback ? fallback.craftSec : 60;
  }
  const item = getCatalogItem(b.itemId);
  const recipe = FARM_WORKSHOP_RECIPES.find(
    (r) => r.id === recipeId && (!item?.workshopGroupId || r.workshopGroupId === item.workshopGroupId)
  );
  if (!item || !recipe) return 60;
  return Math.max(1, Math.ceil(questsComputeWorkshopRecipeDurationMs(sim, b, item, recipe, now) / 1000));
}

export function questsEnqueueWorkshopRecipe(sim: ParkSimulation, uid: string, recipeId: string): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor) {
      return { ok: false, msg: 'Chế độ Khách Tham Quan — không thể đặt khay lò nhà bạn bè!' };
    }
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b) return { ok: false, msg: 'Không tìm thấy xưởng chế biến!' };
    const item = getCatalogItem(b.itemId);
    if (!item?.workshopGroupId) return { ok: false, msg: 'Công trình này không có lò chế biến!' };
    if (Date.now() < b.constructEndsAt) return { ok: false, msg: 'Xưởng đang hoàn thiện xây dựng!' };

    const recipe = FARM_WORKSHOP_RECIPES.find(
      (r) => r.id === recipeId && r.workshopGroupId === item.workshopGroupId
    );
    if (!recipe) return { ok: false, msg: 'Công thức không hợp lệ!' };

    const maxQueue = getEffectiveWorkshopQueueCapacity(b);
    const curQueue = b.workshopQueue ?? [];
    if (curQueue.length >= maxQueue) {
      return { ok: false, msg: `Hàng đợi lò đã đầy (${maxQueue}/${maxQueue} khay)!` };
    }
    const readyCount = b.readyFarmGoods?.length ?? 0;
    if (readyCount + curQueue.length >= MAX_WORKSHOP_READY_GOODS) {
      return {
        ok: false,
        msg: `Mái xưởng đã kín ${MAX_WORKSHOP_READY_GOODS} thành phẩm chờ thu — hãy bấm Thu vào Kho Đỏ trước khi đặt thêm khay mới!`,
      };
    }

    if (!sim.state.sandboxMode) {
      if (sim.state.level < recipe.unlockLevel) {
        return { ok: false, msg: `Công thức này mở khóa ở Cấp ${recipe.unlockLevel}!` };
      }
      for (const req of recipe.inputs) {
        const have = sim.getFarmItemCount(req.itemId);
        if (have < req.qty) {
          const meta = getFarmItemMeta(req.itemId);
          return {
            ok: false,
            msg: `Thiếu ${req.qty - have} ${meta.emoji} ${meta.name} trong Kho Nông Sản!`,
          };
        }
      }
      for (const req of recipe.inputs) {
        sim.consumeFarmItemFromBarn(req.itemId, req.qty);
      }
    }

    const now = Date.now();
    const durMs = questsComputeWorkshopRecipeDurationMs(sim, b, item, recipe, now);
    const startAt = curQueue.length > 0 ? Math.max(now, curQueue[curQueue.length - 1].endsAt) : now;
    const nextSlot = {
      goodId: recipe.goodId,
      startedAt: startAt,
      endsAt: startAt + durMs,
      recipeId: recipe.id,
      ...(recipe.chainTier ? { chainTier: recipe.chainTier } : {}),
    };
    b.workshopQueue = [...curQueue, nextSlot];

    const outMeta = FARM_GOODS[recipe.goodId];
    const recipeTitle = recipe.name ?? outMeta.name;
    const durLabel = formatDurationCompactVi(Math.ceil(durMs / 1000));
    sim.audio.playPlace();
    sim.onBuildingTactile?.(b.uid);
    sim.spawnFloatingText(
      b.gx + item.width * 0.5,
      b.gy + item.height * 0.5,
      `🔥 Lên khay ${outMeta.emoji} ${recipeTitle}!`,
      '#fde047'
    );
    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      msg: `🔥 Đã đưa ${outMeta.emoji} ${recipeTitle} vào lò (${durLabel})!`,
    };
}

export function questsSpeedUpWorkshopSlot(sim: ParkSimulation, uid: string): boolean {
    if (sim.isVisitingNeighbor) return false;
    const b = sim.state.buildings.find((x) => x.uid === uid);
    if (!b || !b.workshopQueue || b.workshopQueue.length === 0) return false;
    const now = Date.now();
    if ((b.readyFarmGoods?.length ?? 0) >= MAX_WORKSHOP_READY_GOODS) {
      sim.onToast?.(
        `Khay đặc sản đang đầy ${MAX_WORKSHOP_READY_GOODS}/${MAX_WORKSHOP_READY_GOODS} món — hãy thu hoạch bớt trước khi tăng tốc lò nhé!`,
        '🥧'
      );
      return false;
    }
    if (b.workshopQueue[0].endsAt <= now) {
      sim.tickProductionToTimestamp(now, false);
      sim.saveToStorage();
      sim.onUiChange?.();
      return false;
    }
    if (!sim.state.sandboxMode && sim.state.timeSand < 1) {
      sim.onToast?.('Cần 1 ⏳ Cát Xoay Thời Gian để ra lò ngay mẻ bánh hiện tại!', '⏳');
      return false;
    }
    if (!sim.state.sandboxMode) {
      sim.state.timeSand -= 1;
    }
    b.workshopQueue[0].endsAt = now - 1;
    for (let i = 1; i < b.workshopQueue.length; i++) {
      const prevDur = Math.max(1000, b.workshopQueue[i].endsAt - b.workshopQueue[i].startedAt);
      const nextStart = i === 1 ? now : Math.max(now, b.workshopQueue[i - 1].endsAt);
      b.workshopQueue[i].startedAt = nextStart;
      b.workshopQueue[i].endsAt = nextStart + prevDur;
    }
    sim.tickProductionToTimestamp(now, false);
    sim.audio.playSpell();
    sim.saveToStorage();
    sim.onUiChange?.();
    return true;
}

function createDistinctFarmOwlOrder(
  sim: ParkSimulation,
  orders: ReadonlyArray<FarmOwlOrder>,
  replaceIdx: number,
  seedStepBias: number,
  nowMs = Date.now()
): FarmOwlOrder {
  const otherSenders = new Set<string>();
  for (let i = 0; i < orders.length; i++) {
    if (i === replaceIdx) continue;
    const o = orders[i];
    if (o && (!o.trashedUntilAt || o.trashedUntilAt <= nowMs)) {
      otherSenders.add(o.senderId);
    }
  }
  sim.owlSeedCounter += 1;
  let candidate = createCanonFarmOwlOrder(
    sim.state.level,
    sim.owlSeedCounter + replaceIdx * seedStepBias,
    sim.state.buildings
  );
  for (let tries = 0; tries < 8 && otherSenders.has(candidate.senderId); tries++) {
    sim.owlSeedCounter += 1;
    candidate = createCanonFarmOwlOrder(
      sim.state.level,
      sim.owlSeedCounter + replaceIdx * seedStepBias,
      sim.state.buildings
    );
  }
  return candidate;
}

export function questsGetOwlRequirementHelpState(sim: ParkSimulation, 
    orderId: string,
    reqIndex: number
  ): NeighborSocialState['playerOwlHelpRequests'][number] | undefined {
    const social = sim.ensureNeighborSocial();
    return social.playerOwlHelpRequests.find(
      (r) => r.orderId === orderId && r.reqIndex === reqIndex
    );
}

export function questsCanFulfillFarmOwlOrder(sim: ParkSimulation, order: FarmOwlOrder): boolean {
    if (order.trashedUntilAt && order.trashedUntilAt > Date.now()) return false;
    if (sim.state.sandboxMode) return true;
    return order.requirements.every((req, reqIdx) => {
      const helped = questsGetOwlRequirementHelpState(sim, order.id, reqIdx);
      if (helped?.fulfilledAt) return true;
      return sim.getFarmItemCount(req.itemId) >= req.qty;
    });
}

export function questsGetReadyOwlOrdersCount(sim: ParkSimulation): number {
    const barn = sim.ensureFarmBarn();
    return barn.owlOrders.filter((o) => questsCanFulfillFarmOwlOrder(sim, o)).length;
}

export function questsFulfillFarmOwlOrder(sim: ParkSimulation, orderId: string): { ok: boolean; msg: string } {
    const barn = sim.ensureFarmBarn();
    const idx = barn.owlOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) return { ok: false, msg: 'Không tìm thấy đơn hàng Cú này!' };
    const order = barn.owlOrders[idx];

    if (!questsCanFulfillFarmOwlOrder(sim, order)) {
      const missing = order.requirements.find((r, reqIdx) => {
        const helped = questsGetOwlRequirementHelpState(sim, order.id, reqIdx);
        if (helped?.fulfilledAt) return false;
        return sim.getFarmItemCount(r.itemId) < r.qty;
      });
      const mMeta = missing ? getFarmItemMeta(missing.itemId) : null;
      return {
        ok: false,
        msg: mMeta
          ? `Kho còn thiếu ${mMeta.emoji} ${mMeta.name} — hãy gieo trồng, nướng thêm hoặc bấm "🤝 Nhờ bạn" nhé!`
          : 'Chưa đủ nông sản trong Kho!',
      };
    }

    if (!sim.state.sandboxMode) {
      for (let reqIdx = 0; reqIdx < order.requirements.length; reqIdx++) {
        const helped = questsGetOwlRequirementHelpState(sim, order.id, reqIdx);
        if (helped?.fulfilledAt) continue;
        const req = order.requirements[reqIdx];
        sim.consumeFarmItemFromBarn(req.itemId, req.qty);
      }
    }

    const social = sim.ensureNeighborSocial();
    social.playerOwlHelpRequests = social.playerOwlHelpRequests.filter(
      (r) => r.orderId !== order.id
    );

    const spotlightBonus = farmGetOwlOrderSpotlightBonus(sim, order);
    const feastSickleMult = getHarvestFeastActivePerks(sim).harvestOrderSickleMult;
    const baseOrderSickle = Math.round(order.rewardSickle * feastSickleMult);
    const nextStreak = (barn.deliveryStreak ?? 0) + 1;
    barn.deliveryStreak = nextStreak;
    const hitDeliveryStreak = nextStreak % 3 === 0;
    const streakBonusSickle = hitDeliveryStreak ? Math.max(4, Math.round(baseOrderSickle * 0.2)) : 0;
    const totalOrderSickle = baseOrderSickle + streakBonusSickle;

    sim.state.galleons += totalOrderSickle;
    sim.state.finance.shopRevenue += totalOrderSickle;
    sim.state.stats.butterbeerServed += 1;
    const compostReward = (spotlightBonus.hasSpotlight ? spotlightBonus.bonusCompost : 0) + (hitDeliveryStreak ? 1 : 0);
    if (compostReward > 0) {
      sim.state.herbalCompost = Math.min(
        99999,
        Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + compostReward
      );
    }
    advanceHayDayHarvestDropMeter(sim, 1, 14.5, 19.5);
    if (order.rewardMugglePlug) {
      barn.goods.muggle_plug_kit = (barn.goods.muggle_plug_kit ?? 0) + order.rewardMugglePlug;
    }
    barn.ordersDelivered = (barn.ordersDelivered ?? 0) + 1;

    // Farm -> Mini-game Fuel: Feast Orders grant +1 Time Sand & every 2 Owl Orders gift +1 Booster!
    const sandBonus = order.isFeastMarquee ? 1 : 0;
    if (sandBonus > 0) {
      sim.state.timeSand += sandBonus;
      sim.onRewardFly?.('sand', sandBonus, 14.5, 19.5);
    }
    let boosterTag = '';
    if (barn.ordersDelivered % 2 === 0 && sim.state.match3) {
      const cycle: Match3BoosterId[] = ['reparo_hammer', 'row_col_cannon', 'alohomora_shuffle'];
      const pick = cycle[(barn.ordersDelivered / 2) % cycle.length];
      sim.state.match3.boosters[pick] = (sim.state.match3.boosters[pick] ?? 0) + 1;
      const bMeta = MATCH3_BOOSTERS.find((b) => b.id === pick);
      if (bMeta) boosterTag = ` +1 ${bMeta.emoji} ${bMeta.shortLabel}`;
    }

    let talismanTag = '';
    if (order.isFeastMarquee || barn.ordersDelivered % 3 === 0) {
      if (sim.grantPhoenixTalisman(1) > 0) {
        talismanTag = ' +1 🔥 Bùa Phượng Hoàng';
      }
    }

    questsAddXp(sim, order.rewardXp + spotlightBonus.bonusXp);
    questsAddHarvestFeastPoints(
      sim,
      (order.isFeastMarquee ? 30 : 22) + spotlightBonus.bonusFeastPoints
    );
    questsRecordQuestProgress(sim, 'serve_butterbeer', undefined, 1);
    questsRecordQuestProgress(sim, 'harvest_galleons', undefined, totalOrderSickle);
    questsRecordQuestProgress(sim, 'fulfill_owl_order', undefined, 1);
    sim.recordWeeklyDerbyProgress('owl_order', 1);
    recordMultitaskProgress(sim, 'owl_order', 1);
    sim.recordFarmScoreAction('owl_order', {
      pointsOverride: computeOwlOrderFarmXp(Boolean(order.isFeastMarquee), hitDeliveryStreak),
      labelOverrideVi: order.isFeastMarquee
        ? hitDeliveryStreak
          ? 'Đơn Cú Đại Tiệc (Chuỗi)'
          : 'Đơn Cú Đại Tiệc'
        : hitDeliveryStreak
          ? 'Giao Đơn Hàng Cú (Chuỗi)'
          : 'Giao Đơn Hàng Cú',
    });

    barn.owlOrders[idx] = createDistinctFarmOwlOrder(sim, barn.owlOrders, idx, 3);

    sim.audio.playOwlHoot(0.045);
    sim.audio.playHarvestBubble();
    sim.onRewardFly?.('galleons', totalOrderSickle, 14.5, 19.5);
    const plugTag = order.rewardMugglePlug ? ` +${order.rewardMugglePlug} 🔌 Phích Cắm` : '';
    const sandTag = sandBonus > 0 ? ` +${sandBonus} ⏳ Cát` : '';
    const fairTag = spotlightBonus.hasSpotlight
      ? ` +${spotlightBonus.bonusCompost} 🌿 Phân Ủ (🎪 Tiêu Điểm)`
      : '';
    const streakTag = hitDeliveryStreak
      ? ` • 🔥 Chuỗi ${nextStreak} đơn (+${streakBonusSickle} Sickle & +1 🌿)`
      : '';
    const msg = `🦉 Cú ${order.owlName} giao đơn cho ${order.senderName}! Nhận +${totalOrderSickle} Sickle${fairTag}${streakTag}${sandTag}${talismanTag}${boosterTag}${plugTag}!`;
    sim.onToast?.(msg, '🦉');
    sim.advanceTutorialStep('build_and_owl_order');
    sim.checkAndToastAchievements?.();
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg };
}

// HPVN: 3 free owl-order rerolls per VN day per farm (the count survives delivering an order)
export const OWL_REROLLS_PER_DAY = 3;

export function questsGetOwlRerollsLeft(sim: ParkSimulation): number {
    const used = sim.state.owlRerollDaily?.dayKey === getVietnamCalendarKey() ? sim.state.owlRerollDaily.count : 0;
    return Math.max(0, OWL_REROLLS_PER_DAY - used);
}

export function questsRefreshFarmOwlOrder(sim: ParkSimulation, orderId: string): boolean {
    const barn = sim.ensureFarmBarn();
    const idx = barn.owlOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;
    if (questsGetOwlRerollsLeft(sim) <= 0) {
      sim.onToast?.('Hết lượt đổi hôm nay', '✉️');
      return false;
    }
    const dayKey = getVietnamCalendarKey();
    const prevUsed = sim.state.owlRerollDaily?.dayKey === dayKey ? sim.state.owlRerollDaily.count : 0;
    sim.state.owlRerollDaily = { dayKey, count: prevUsed + 1 };
    const social = sim.ensureNeighborSocial();
    social.playerOwlHelpRequests = social.playerOwlHelpRequests.filter(
      (r) => r.orderId !== orderId
    );
    barn.owlOrders[idx] = createDistinctFarmOwlOrder(sim, barn.owlOrders, idx, 5);
    sim.audio.playOwlHoot(0.03);
    sim.onToast?.('🦉 Cú đưa thư vừa mang tới một mảnh giấy da cừu đặt hàng mới!', '✉️');
    sim.saveToStorage();
    sim.onUiChange?.();
    return true;
}

/** Hay Day Truck Board: xé đơn không thích miễn phí không giới hạn, hồi đơn mới sau 5 phút (hoặc đổi ngay bằng 1 Cát). */
export const OWL_ORDER_TRASH_COOLDOWN_MS = 300_000;

export function questsTrashFarmOwlOrder(
  sim: ParkSimulation,
  orderId: string,
  nowMs = Date.now()
): { ok: boolean; msg: string } {
  const barn = sim.ensureFarmBarn();
  const order = barn.owlOrders.find((o) => o.id === orderId);
  if (!order) return { ok: false, msg: 'Không tìm thấy Đơn Cú này!' };
  if (order.trashedUntilAt && order.trashedUntilAt > nowMs) {
    return { ok: false, msg: 'Ô đơn này đang chờ cú mang đơn mới về!' };
  }
  order.trashedUntilAt = nowMs + OWL_ORDER_TRASH_COOLDOWN_MS;
  barn.deliveryStreak = 0;
  const social = sim.ensureNeighborSocial();
  social.playerOwlHelpRequests = social.playerOwlHelpRequests.filter((r) => r.orderId !== orderId);
  sim.audio.playClick();
  const msg = '🧹 Đã xé đơn hàng khó — Cú sẽ mang đơn mới về sau 5 phút (hoặc dùng 1 ⏳ Cát gọi ngay)!';
  sim.onToast?.(msg, '🧹');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function questsTickTrashedOwlOrders(sim: ParkSimulation, nowMs = Date.now()): boolean {
  const barn = sim.state.farmBarn;
  if (!barn || !Array.isArray(barn.owlOrders)) return false;
  let refreshedAny = false;
  for (let i = 0; i < barn.owlOrders.length; i++) {
    const o = barn.owlOrders[i];
    if (o?.trashedUntilAt && nowMs >= o.trashedUntilAt) {
      barn.owlOrders[i] = createDistinctFarmOwlOrder(sim, barn.owlOrders, i, 7, nowMs);
      refreshedAny = true;
    }
  }
  return refreshedAny;
}

export function questsInstantRestoreTrashedOwlOrder(
  sim: ParkSimulation,
  orderId: string,
  nowMs = Date.now()
): { ok: boolean; msg: string } {
  const barn = sim.ensureFarmBarn();
  const idx = barn.owlOrders.findIndex((o) => o.id === orderId);
  if (idx === -1) return { ok: false, msg: 'Không tìm thấy ô đơn hàng!' };
  const order = barn.owlOrders[idx];
  if (!order.trashedUntilAt || order.trashedUntilAt <= nowMs) {
    questsTickTrashedOwlOrders(sim, nowMs);
    return { ok: true, msg: '🦉 Đơn mới đã sẵn sàng trên bảng!' };
  }
  if (!sim.state.sandboxMode && sim.state.timeSand < 1) {
    return { ok: false, msg: 'Cần 1 ⏳ Cát Xoay Thời Gian để gọi Cú mang đơn mới ngay!' };
  }
  if (!sim.state.sandboxMode) {
    sim.state.timeSand -= 1;
  }
  barn.owlOrders[idx] = createDistinctFarmOwlOrder(sim, barn.owlOrders, idx, 9, nowMs);
  sim.audio.playOwlHoot(0.035);
  const msg = '⏳ Đã gọi Cú mang đơn hàng mới về tức thì!';
  sim.onToast?.(msg, '🦉');
  sim.saveToStorage();
  sim.onUiChange?.();
  return { ok: true, msg };
}

export function questsGetBrewDurationSec(sim: ParkSimulation, recipe: CraftRecipeDef): number {
    const ownBuildings = (sim.homeStateWhileVisiting ?? sim.state).buildings;
    const hasWorkshop = ownBuildings.some(
      (b) => getCatalogItem(b.itemId)?.isWorkshopBrewery && Date.now() >= b.constructEndsAt
    );
    const hasSynergy = !sim.isVisitingNeighbor && sim.activeSynergies.activeIds.has('combo_herb_brewery');
    const isStorm = sim.getCurrentWeather().kind === 'storm';
    let sec = computeEconomicCycleSeconds(sim.state.supply?.brewCompletedCount ?? 0, recipe.brewSec);
    if (hasWorkshop) sec *= 0.55;
    if (hasSynergy) sec *= 0.78;
    if (isStorm) sec *= 0.85;
    return Math.max(4, Math.round(sec));
}

export function questsQuickHarvestHerbs(sim: ParkSimulation): { ok: boolean; msg: string } {
    if (sim.isVisitingNeighbor || sim.isHeadmasterPreview) {
      return { ok: false, msg: 'Chỉ có thể thu hoạch luống thảo dược tại vườn nhà của bạn!' };
    }
    const now = Date.now();
    const waitMs = 20_000;
    const elapsed = now - (sim.state.supply.lastHerbPlotHarvestAt || 0);
    if (!sim.state.sandboxMode && elapsed < waitMs) {
      const left = Math.ceil((waitMs - elapsed) / 1000);
      return { ok: false, msg: `Luống thảo dược đang mọc mầm mới (${left}s nữa)!` };
    }
    sim.state.supply.lastHerbPlotHarvestAt = now;
    const bonus = sim.state.buildings.some(
      (b) => b.itemId === 'burrow_greenhouse_canon' && now >= b.constructEndsAt
    )
      ? 2
      : 1;
    sim.state.supply.ingredients.mandrake_leaf = Math.min(
      99,
      (sim.state.supply.ingredients.mandrake_leaf ?? 0) + 2 * bonus
    );
    sim.state.supply.ingredients.sweet_pumpkin = Math.min(
      99,
      (sim.state.supply.ingredients.sweet_pumpkin ?? 0) + 2 * bonus
    );
    sim.state.supply.ingredients.starlight_dust = Math.min(
      99,
      (sim.state.supply.ingredients.starlight_dust ?? 0) + 1 * bonus
    );
    sim.state.supply.ingredients.magic_cacao = Math.min(
      99,
      (sim.state.supply.ingredients.magic_cacao ?? 0) + 1 * bonus
    );
    questsAddXp(sim, 14);
    sim.audio.playHarvestBubble();
    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      msg: `🌿 Đã thu hoạch rổ Thảo Dược tươi (+${2 * bonus}🌿 +${2 * bonus}🎃 +${bonus} Bột Sao +${bonus} Ca-cao)!`,
    };
}

export function questsStartBrewing(sim: ParkSimulation, goodId: CraftedGoodId): { ok: boolean; msg: string } {
    if (sim.state.supply.activeBrew) {
      return { ok: false, msg: 'Vạc phép thuật đang bận ủ mẻ hiện tại!' };
    }
    const recipe = CRAFT_RECIPES.find((r) => r.id === goodId);
    if (!recipe) return { ok: false, msg: 'Không tìm thấy công thức' };

    if (!sim.state.sandboxMode) {
      for (const [ingKey, reqQty] of Object.entries(recipe.inputs)) {
        const k = ingKey as keyof GameState['supply']['ingredients'];
        if ((sim.state.supply.ingredients[k] ?? 0) < (reqQty ?? 0)) {
          return {
            ok: false,
            msg: `Thiếu ${RAW_INGREDIENTS_INFO[k].emoji} ${RAW_INGREDIENTS_INFO[k].name}!`,
          };
        }
      }
      for (const [ingKey, reqQty] of Object.entries(recipe.inputs)) {
        const k = ingKey as keyof GameState['supply']['ingredients'];
        sim.state.supply.ingredients[k] -= reqQty ?? 0;
      }
    }

    const durSec = sim.state.sandboxMode ? 1 : questsGetBrewDurationSec(sim, recipe);
    sim.state.supply.activeBrew = {
      goodId,
      endsAt: Date.now() + durSec * 1000,
    };
    sim.audio.playSpell();
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg: `🧪 Bắt đầu ủ ${recipe.name} (${formatDurationCompactVi(durSec)})!` };
}

export function questsSpeedUpBrewing(sim: ParkSimulation): boolean {
    if (!sim.state.supply.activeBrew) return false;
    if (!sim.state.sandboxMode && sim.state.timeSand < 1) {
      sim.onToast?.('Cần 1 ⏳ Cát Xoay Thời Gian để hoàn tất mẻ ủ ngay lập tức!', '⏳');
      return false;
    }
    if (!sim.state.sandboxMode) sim.state.timeSand -= 1;
    sim.state.supply.activeBrew.endsAt = Date.now() - 1;
    sim.tickProductionToTimestamp(Date.now());
    sim.saveToStorage();
    sim.onUiChange?.();
    return true;
}

export function questsUseCraftedGood(sim: ParkSimulation, goodId: CraftedGoodId): { ok: boolean; msg: string } {
    if ((sim.state.supply.goods[goodId] ?? 0) < 1 && !sim.state.sandboxMode) {
      return { ok: false, msg: 'Chưa có thành phẩm trong kho — hãy nấu ở Vạc Chế Biến trước nhé!' };
    }
    if (!sim.state.sandboxMode) {
      sim.state.supply.goods[goodId] -= 1;
    }
    const now = Date.now();
    let msg = '';
    if (goodId === 'aged_butterbeer') {
      sim.state.supply.butterbeerBoostEndsAt =
        Math.max(now, sim.state.supply.butterbeerBoostEndsAt || 0) + 240_000;
      if (sim.state.match3) {
        sim.state.match3.hearts = MAX_MATCH3_HEARTS;
        sim.state.match3.nextHeartAt = 0;
      }
      msg = '🍻 Đã cấp Thùng Bia Bơ Ủ Tuyết: +85% doanh thu Cửa Tiệm (4p) & hồi đầy 5 ❤️ Tim Bùa Gặt Honeydukes!';
    } else if (goodId === 'felix_potion') {
      sim.state.supply.felixBoostEndsAt =
        Math.max(now, sim.state.supply.felixBoostEndsAt || 0) + 240_000;
      msg = '✨ Phúc Lạc Dược phát huy: +35% Sao XP toàn trang trại trong 4 phút!';
    } else if (goodId === 'golden_choc_box') {
      const gold = Math.max(1, Math.round((180 + sim.state.level * 35) / 5));
      sim.state.galleons += gold;
      sim.state.finance.shopRevenue += gold;
      questsAddXp(sim, 65);
      msg = `🎁 Mở Hộp Quà Hoàng Kim nhận +${gold} Sickle & +65 XP!`;
    } else if (goodId === 'dragon_firework') {
      sim.launchFireworksShow(12);
      msg = '🎆 ĐẠI TIỆC PHÁO HOA RỒNG LỬA RỰC SÁNG BẦU TRỜI (Khách cực vui)!'; // HPVN: house points are the server's
    }
    sim.audio.playLevelUp();
    sim.onToast?.(msg, '✨');
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg };
}

export interface CargoCrateStockInfo {
  barnItemId: FarmItemId;
  haveBarn: number;
  haveBrew: number;
  allowBrewEquiv: boolean;
  canFulfill: boolean;
  preferSource: 'barn' | 'brew';
}

export function questsGetCargoCrateStockInfo(
  sim: ParkSimulation,
  crate: ExpressCargoCrate
): CargoCrateStockInfo {
  const barnItemId: FarmItemId = crate.farmItemId ?? CRAFTED_TO_BARN_EQUIV[crate.goodId];
  const haveBarn = sim.getFarmItemCount(barnItemId);
  const haveBrew = sim.state.supply.goods[crate.goodId] ?? 0;
  const allowBrewEquiv = !crate.farmItemId || crate.id.endsWith('_2');
  const canFulfill =
    !crate.fulfilled &&
    (Boolean(sim.state.sandboxMode) ||
      haveBarn >= crate.qtyRequired ||
      (allowBrewEquiv && haveBrew >= crate.qtyRequired));
  const preferSource: 'barn' | 'brew' =
    haveBarn >= crate.qtyRequired || !allowBrewEquiv ? 'barn' : 'brew';
  return {
    barnItemId,
    haveBarn,
    haveBrew,
    allowBrewEquiv,
    canFulfill,
    preferSource,
  };
}

export function questsCheckAndDepartCargoTrain(sim: ParkSimulation): {
  departed: boolean;
  msg?: string;
} {
  if (sim.isVisitingNeighbor) {
    return { departed: false };
  }
  const allDone =
    sim.state.supply.cargoCrates.length > 0 &&
    sim.state.supply.cargoCrates.every((c) => c.fulfilled);
  if (!allDone) return { departed: false };
  const now = Date.now();
  const baseBonusG = Math.max(1, Math.round((240 + sim.state.level * 40) / 5));
  const arrivedAt =
    typeof sim.state.supply.boatArrivedAt === 'number' && sim.state.supply.boatArrivedAt > 0
      ? sim.state.supply.boatArrivedAt
      : now;
  const isEarlyBird = now - arrivedAt <= RIVER_BOAT_EARLY_BIRD_WINDOW_SEC * 1000;
  const earlyBirdSickle = isEarlyBird ? Math.max(1, Math.round(baseBonusG * 0.3)) : 0;
  const bonusG = baseBonusG + earlyBirdSickle;
  const bonusXp = Math.round(160 + sim.state.level * 25);
  sim.state.galleons += bonusG;
  sim.state.timeSand += 2;
  if (isEarlyBird) {
    sim.state.herbalCompost = Math.min(
      99999,
      Math.max(0, Math.floor(sim.state.herbalCompost ?? 0)) + 1
    );
  }
  questsAddXp(sim, bonusXp);
  sim.state.stats.cargoTrainsSent = (sim.state.stats.cargoTrainsSent ?? 0) + 1;
  sim.recordFarmScoreAction('cargo_depart', {
    pointsOverride: computeCargoDepartFarmXp(isEarlyBird),
    labelOverrideVi: isEarlyBird ? 'Xuất bến Tàu sớm (Thưởng tốc độ)' : 'Xuất bến trọn chuyến Tàu',
    isEarlyBird,
    nowMs: now,
  });
  sim.state.supply.cargoTrainIndex += 1;
  sim.state.supply.boatArrivedAt = now;
  sim.state.supply.cargoCrates = createCargoCrates(
    sim.state.level,
    sim.state.supply.cargoTrainIndex
  );
  sim.audio.playTrainWhistle();
  sim.launchFireworksShow(6);
  const earlyTag = isEarlyBird ? ` (Xuất bến sớm +${earlyBirdSickle} Sickle & +1 🌿 Phân Ủ!)` : '';
  const msg = `🚂 Tuuu!! Tàu Hàng Tốc Hành xuất bến! Thưởng trọn chuyến +${bonusG} Sickle, +${bonusXp} XP & +2⏳ Cát Thời Gian!${earlyTag}`;
  sim.onToast?.(msg, '🚂');
  return { departed: true, msg };
}

export function questsFulfillCargoCrate(sim: ParkSimulation, crateId: string): { ok: boolean; msg: string } {
    const crate = sim.state.supply.cargoCrates.find((c) => c.id === crateId);
    if (!crate || crate.fulfilled) {
      return { ok: false, msg: 'Kiện hàng này đã đóng xong rồi!' };
    }
    const info = questsGetCargoCrateStockInfo(sim, crate);
    if (!info.canFulfill) {
      const meta = getFarmItemMeta(info.barnItemId);
      return {
        ok: false,
        msg: `Kho Đỏ còn thiếu ${meta.emoji} ${meta.name} (${info.haveBarn}/${crate.qtyRequired}) — hãy thu hoạch/nấu thêm hoặc nhờ bạn bè đóng hộ!`,
      };
    }
    if (!sim.state.sandboxMode) {
      if (info.preferSource === 'barn') {
        sim.consumeFarmItemFromBarn(info.barnItemId, crate.qtyRequired);
      } else {
        sim.state.supply.goods[crate.goodId] = Math.max(
          0,
          (sim.state.supply.goods[crate.goodId] ?? 0) - crate.qtyRequired
        );
      }
    }
    crate.fulfilled = true;
    sim.state.galleons += crate.rewardSickle;
    sim.state.finance.harvestRevenue += crate.rewardSickle;
    sim.state.timeSand += crate.rewardTimeSand;
    questsAddXp(sim, crate.rewardXp);
    questsRecordQuestProgress(sim, 'harvest_galleons', undefined, crate.rewardSickle);
    questsRecordQuestProgress(sim, 'load_river_boat', undefined, 1);
    sim.recordWeeklyDerbyProgress('cargo_crate', 1);
    sim.recordFarmScoreAction('cargo_crate');
    sim.audio.playHarvestBubble();

    const departure = questsCheckAndDepartCargoTrain(sim);
    if (departure.departed && departure.msg) {
      sim.saveToStorage();
      sim.onUiChange?.();
      return { ok: true, msg: departure.msg };
    }

    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      msg: `📦 Đã chất kiện hàng lên tàu (+${crate.rewardSickle} Sickle, +${crate.rewardXp} XP, +${crate.rewardTimeSand}⏳)!`,
    };
}

export function questsUnveilBuilding(sim: ParkSimulation, uid: string): RibbonUnveilCelebration | null {
    if (sim.isVisitingNeighbor) return null;
    const target = sim.state.buildings.find((x) => x.uid === uid && Boolean(x.awaitingUnveil));
    if (!target) return null;

    const item = getCatalogItem(target.itemId);
    if (!item) {
      target.awaitingUnveil = undefined;
      return null;
    }

    target.awaitingUnveil = undefined;
    // HPVN: the ribbon-cut reward pays once per building type per farm (place -> cut -> delete -> refund loop)
    const paidItems = (sim.state.ribbonPaidItems ??= []);
    const firstOfType = !paidItems.includes(item.id);
    const bonusSickle = !firstOfType ? 0 : Math.max(
      6,
      Math.round((item.baseIncome || 5) * 1.6 + Math.max(1, item.unlockLevel) * 0.8)
    );
    const bonusXp = !firstOfType ? 0 : Math.max(15, Math.round(Math.max(8, item.xpPerCollect) * 1.6));
    const feastPoints = firstOfType ? 25 : 0;

    if (firstOfType) {
      paidItems.push(item.id);
      const finishXpItems = (sim.state.finishXpItemIds ??= []);
      if (!finishXpItems.includes(item.id)) finishXpItems.push(item.id);
      sim.state.galleons += bonusSickle;
      sim.state.finance.harvestRevenue += bonusSickle;
      questsAddXp(sim, bonusXp);
      const feast = questsEnsureHarvestFeast(sim);
      feast.unveilsCompleted = (feast.unveilsCompleted ?? 0) + 1;
      questsAddHarvestFeastPoints(sim, feastPoints);
      questsRecordQuestProgress(sim, 'harvest_galleons', undefined, bonusSickle);
      sim.recordFarmScoreAction('building_unveil', {
        labelOverrideVi: `Khánh thành ${item.name}`,
      });
    }

    const targetZoneId = getZoneAt(target.gx, target.gy).id;
    let speakerName = 'Bà Molly Weasley';
    let speakerEmoji = '🥧';
    let quoteVi = `Chúc mừng khánh thành "${item.name}"! Cả nhà Weasley mang bánh táo nóng hổi sang mừng tân gia đây!`;

    if (item.id.includes('arthur') || item.category === 'ride') {
      speakerName = 'Ông Arthur Weasley';
      speakerEmoji = '🔌';
      quoteVi = `Tuyệt vời! Cơ cấu bánh răng và bùa chú của "${item.name}" vận hành trơn tru không chê vào đâu được!`;
    } else if (item.id.includes('hagrid') || targetZoneId === 'bia_rung_cam' || targetZoneId === 'ho_den') {
      speakerName = 'Rubeus Hagrid';
      speakerEmoji = '🎃';
      quoteVi = `Hoành tráng hết sảy! "${item.name}" ấm cúng thế này thì cả Hogsmeade đều muốn ghé thăm mỗi ngày!`;
    } else if (item.id.includes('greenhouse') || item.id.includes('owl')) {
      speakerName = 'Hermione Granger';
      speakerEmoji = '📚';
      quoteVi = `Bố cục ánh sáng và thông gió của "${item.name}" đạt chuẩn xuất sắc theo sách Thảo Dược Học Hogwarts!`;
    } else if (item.id.includes('honeydukes') || item.id.includes('broomsticks')) {
      speakerName = 'Ron Weasley';
      speakerEmoji = '🍬';
      quoteVi = `Mơ ước thành sự thật rồi! "${item.name}" vừa cắt băng đã tỏa hương kẹo bơ ngọt lịm khắp con dốc!`;
    }

    const { bw, bh } = sim.getBuildingFootprint(item, target.rotation);
    const cx = target.gx + bw * 0.5;
    const cy = target.gy + bh * 0.5;

    if (typeof sim.audio.playRibbonCut === 'function') {
      sim.audio.playRibbonCut();
    } else {
      sim.audio.playBuildComplete();
    }
    sim.onBuildingTactile?.(target.uid);
    villagersTriggerNearbyCheer(sim, cx, cy, 14, 3.2, 4);
    if (firstOfType) sim.onRewardFly?.('galleons', bonusSickle, cx, cy);
    sim.spawnFloatingText(
      cx,
      cy,
      firstOfType
        ? `🎀 Khánh thành! +${bonusSickle} Sickle +${bonusXp}⭐ +${feastPoints}🍁`
        : '🎀 Khánh thành!',
      '#fde047'
    );

    const celebration: RibbonUnveilCelebration = {
      uid: target.uid,
      itemId: item.id,
      buildingName: item.name,
      gx: cx,
      gy: cy,
      bonusSickle,
      bonusXp,
      feastPoints,
      speakerName,
      speakerEmoji,
      quoteVi,
    };

    sim.onRibbonUnveiled?.(celebration);
    sim.checkAndToastAchievements?.();
    sim.saveToStorage();
    sim.onUiChange?.();
    return celebration;
}

export function questsEnsureHarvestFeast(sim: ParkSimulation): HarvestFeastState {
    if (!sim.state.harvestFeast) {
      sim.state.harvestFeast = createInitialHarvestFeastState();
    }
    return sim.state.harvestFeast;
}

export function questsAddHarvestFeastPoints(sim: ParkSimulation, pts: number): { added: number; newlyUnlockedTiers: number[] } {
    if (pts <= 0 || sim.isHeadmasterPreview) {
      return { added: 0, newlyUnlockedTiers: [] };
    }
    const feast = questsEnsureHarvestFeast(sim);
    const maxPts = HARVEST_FEAST_TIERS[HARVEST_FEAST_TIERS.length - 1]?.pointsRequired ?? 5300;
    const rawPts = Math.round(pts);
    const before = feast.points;
    const after = Math.min(maxPts, before + rawPts);
    const added = Math.max(0, after - before);
    const overflow = Math.max(0, before + rawPts - maxPts);
    feast.points = after;
    feast.totalPointsAllTime = (feast.totalPointsAllTime ?? 0) + rawPts;
    if (
      overflow > 0 &&
      (feast.claimedTiers.length >= HARVEST_FEAST_TIERS.length || after >= maxPts)
    ) {
      feast.endlessPoints = Math.min(999_999, Math.max(0, Math.floor(feast.endlessPoints ?? 0)) + overflow);
    }

    const newlyUnlockedTiers: number[] = [];
    for (const def of HARVEST_FEAST_TIERS) {
      if (before < def.pointsRequired && after >= def.pointsRequired) {
        newlyUnlockedTiers.push(def.tier);
      }
    }

    if (newlyUnlockedTiers.length > 0) {
      const topTier = newlyUnlockedTiers[newlyUnlockedTiers.length - 1];
      const def = HARVEST_FEAST_TIERS.find((t) => t.tier === topTier);
      if (def) {
        sim.onToast?.(
          `🍁 Đại Tiệc Mùa Gặt mở khóa Bậc ${def.tier}/${HARVEST_FEAST_TIERS.length}: "${def.titleVi}" (${formatHarvestFeastRewardVi(def)})!`,
          '🍁'
        );
      }
    }
    return { added, newlyUnlockedTiers };
}

export function questsGetClaimableHarvestFeastCount(sim: ParkSimulation): number {
    const feast = questsEnsureHarvestFeast(sim);
    const claimedSet = new Set(feast.claimedTiers);
    let count = 0;
    for (const def of HARVEST_FEAST_TIERS) {
      if (feast.points >= def.pointsRequired && !claimedSet.has(def.tier)) {
        count++;
      }
    }
    return count;
}

export function questsGrantHarvestFeastTierRewardInternal(sim: ParkSimulation, tier: number): string | null {
    const feast = questsEnsureHarvestFeast(sim);
    const def = HARVEST_FEAST_TIERS.find((t) => t.tier === tier);
    if (!def) return null;
    if (feast.points < def.pointsRequired || feast.claimedTiers.includes(def.tier)) {
      return null;
    }

    feast.claimedTiers.push(def.tier);
    feast.claimedTiers.sort((a, b) => a - b);

    if (def.rewardSickle && def.rewardSickle > 0) {
      sim.state.galleons += def.rewardSickle;
      sim.state.finance.harvestRevenue += def.rewardSickle;
      sim.onRewardFly?.('galleons', def.rewardSickle);
    }
    if (def.rewardXp && def.rewardXp > 0) {
      questsAddXp(sim, def.rewardXp);
    }
    if (def.rewardTimeSand && def.rewardTimeSand > 0) {
      sim.state.timeSand += def.rewardTimeSand;
      sim.onRewardFly?.('sand', def.rewardTimeSand);
    }
    if (def.rewardMugglePlug && def.rewardMugglePlug > 0) {
      const barn = sim.ensureFarmBarn();
      barn.goods.muggle_plug_kit = (barn.goods.muggle_plug_kit ?? 0) + def.rewardMugglePlug;
    }
    if (def.rewardPhoenixTalisman && def.rewardPhoenixTalisman > 0) {
      const addedTal = sim.grantPhoenixTalisman(def.rewardPhoenixTalisman);
      if (addedTal < def.rewardPhoenixTalisman) {
        sim.state.timeSand += def.rewardPhoenixTalisman - addedTal;
      }
    }
    if (def.rewardSeedCropId && (def.rewardSeedQty ?? 0) > 0) {
      sim.addCropSeeds(def.rewardSeedCropId, def.rewardSeedQty!);
    }
    if (def.rewardGoodId && (def.rewardGoodQty ?? 0) > 0) {
      const addedGood = sim.addFarmItemToBarn(def.rewardGoodId, def.rewardGoodQty!);
      if (addedGood < def.rewardGoodQty!) {
        const meta = getFarmItemMeta(def.rewardGoodId);
        sim.state.galleons += meta.sellValue * (def.rewardGoodQty! - addedGood);
      }
    }
    return formatHarvestFeastRewardVi(def);
}

export function questsClaimHarvestFeastTier(sim: ParkSimulation, tier: number): { ok: boolean; msg: string } {
    const label = questsGrantHarvestFeastTierRewardInternal(sim, tier);
    if (!label) {
      return { ok: false, msg: 'Bậc thưởng Đại Tiệc Mùa Gặt này chưa đủ điểm hoặc đã nhận rồi!' };
    }
    sim.audio.playLevelUp();
    const msg = `🍁 Nhận quà Đại Tiệc Mùa Gặt Bậc ${tier}: ${label}!`;
    sim.onToast?.(msg, '🍁');
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg };
}

export function questsClaimAllHarvestFeastTiers(sim: ParkSimulation): { ok: boolean; claimedCount: number; msg: string } {
    const feast = questsEnsureHarvestFeast(sim);
    let claimedCount = 0;
    for (const def of HARVEST_FEAST_TIERS) {
      if (feast.points >= def.pointsRequired && !feast.claimedTiers.includes(def.tier)) {
        if (questsGrantHarvestFeastTierRewardInternal(sim, def.tier)) {
          claimedCount++;
        }
      }
    }
    if (claimedCount <= 0) {
      return { ok: false, claimedCount: 0, msg: 'Hiện chưa có bậc thưởng mới để nhận!' };
    }
    sim.audio.playLevelUp();
    if (claimedCount >= 3) {
      sim.launchFireworksShow(8);
    }
    const msg = `🍁 Đã nhận trọn ${claimedCount} bậc quà Đại Tiệc Mùa Gặt Hang Sóc!`;
    sim.onToast?.(msg, '🍁');
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, claimedCount, msg };
}

export function questsStartNextHarvestFeastCycle(sim: ParkSimulation): { ok: boolean; msg: string } {
    const feast = questsEnsureHarvestFeast(sim);
    if (feast.claimedTiers.length < HARVEST_FEAST_TIERS.length) {
      return {
        ok: false,
        msg: `Hãy hoàn thành và nhận đủ ${HARVEST_FEAST_TIERS.length}/${HARVEST_FEAST_TIERS.length} bậc của Mùa #${feast.seasonCycle} trước nhé!`,
      };
    }
    feast.seasonCycle += 1;
    feast.points = 0;
    feast.claimedTiers = [];
    feast.endlessPoints = 0;
    sim.audio.playLevelUp();
    sim.launchFireworksShow(12);
    const msg = `🎉 Khai hội Đại Tiệc Mùa Gặt Chu Kỳ #${feast.seasonCycle}! Mọi hoạt động nông trại & giải đố tiếp tục tích điểm nhận 30 mốc quà mới!`;
    sim.onToast?.(msg, '🎉');
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg };
}
