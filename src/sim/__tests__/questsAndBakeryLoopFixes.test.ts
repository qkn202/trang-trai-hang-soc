import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FARM_CROPS } from '../../data/catalog';
import {
  createDailyQuests,
  createGardenQuest,
  GARDEN_QUEST_DAILY_LIMIT,
  STORY_QUESTS,
} from '../../data/quests';
import { MagicalAudio } from '../../engine/audio';
import { getMultitaskDailyStatus, MULTITASK_DAILY_LIMIT } from '../hayDay2026Depth';
import { MAX_WORKSHOP_READY_GOODS } from '../hayDayFarming';
import { tickFarmHelperAutoTend } from '../roadsideStandAndEvents';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';
import { advanceWorkshopQueueByMs } from '../simulationEconomy';
import { questsGetGardenContext } from '../simulationQuests';
import type { FarmCropId, FarmGoodId, FarmItemId, PlacedBuilding, WeatherForecastSlot, WorkshopQueueSlot } from '../../types/game';

const CROP_ID_SET = new Set<string>(Object.keys(FARM_CROPS));
function addBarnItem(sim: ParkSimulation, itemId: FarmItemId, qty: number): void {
  const barn = sim.ensureFarmBarn();
  if (CROP_ID_SET.has(itemId)) {
    const cid = itemId as FarmCropId;
    barn.crops[cid] = (barn.crops[cid] ?? 0) + qty;
  } else {
    const gid = itemId as FarmGoodId;
    barn.goods[gid] = (barn.goods[gid] ?? 0) + qty;
  }
}

const storageMap = new Map<string, string>();
vi.stubGlobal('localStorage', {
  getItem: (k: string) => storageMap.get(k) ?? null,
  setItem: (k: string, v: string) => storageMap.set(k, String(v)),
  removeItem: (k: string) => storageMap.delete(k),
  clear: () => storageMap.clear(),
});

function createMockAudio(): MagicalAudio {
  return {
    enabled: true,
    bgmEnabled: true,
    playTone: vi.fn(),
    playSfx: vi.fn(),
    playClick: vi.fn(),
    playSpell: vi.fn(),
    playPlace: vi.fn(),
    playHarvestBubble: vi.fn(),
    playBuildComplete: vi.fn(),
    playLevelUp: vi.fn(),
    playCheekyAlert: vi.fn(),
    playOwlHoot: vi.fn(),
    playMatchPop: vi.fn(),
    playPowerupBlast: vi.fn(),
    playThunder: vi.fn(),
    playCardFound: vi.fn(),
    playCoinChime: vi.fn(),
    playWaterSplash: vi.fn(),
    playTrainWhistle: vi.fn(),
    updateSoundscape: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as unknown as MagicalAudio;
}

function weatherSlot(kind: WeatherForecastSlot['kind']): WeatherForecastSlot {
  return {
    kind,
    icon: kind === 'storm' ? '⚡' : '☀',
    labelVi: kind,
    buffVi: kind,
    startsInSec: 0,
  };
}

function ensureBakery(sim: ParkSimulation, extra: Partial<PlacedBuilding> = {}): PlacedBuilding {
  const existing = sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery');
  if (existing) {
    Object.assign(existing, {
      constructEndsAt: 0,
      awaitingUnveil: false,
      workshopQueue: [],
      readyFarmGoods: [],
      ...extra,
    });
    return existing;
  }
  const now = Date.now();
  const bakery: PlacedBuilding = {
    uid: 'test_molly_apple_bakery',
    itemId: 'molly_apple_bakery',
    gx: 24,
    gy: 24,
    rotation: 0,
    stars: 1,
    placedAt: now - 60_000,
    constructEndsAt: 0,
    awaitingUnveil: false,
    lastTickAt: now,
    storedSickle: 0,
    storedXp: 0,
    readyBubbles: 0,
    durability: 100,
    visitorsServed: 0,
    harvestCycleCount: 0,
    workshopQueue: [],
    readyFarmGoods: [],
    ...extra,
  };
  sim.state.buildings.push(bakery);
  return bakery;
}

describe('Quests & Baking Loop Audit Fixes', () => {
  beforeEach(() => {
    storageMap.clear();
  });

  it('prevents craft_workshop enqueue/cancel exploit and double-counting, crediting once on completion', () => {
    const sim = new ParkSimulation(createMockAudio());
    const bakery = ensureBakery(sim);

    const barn = sim.ensureFarmBarn();
    barn.crops.ottery_wheat = 20;
    barn.crops.burrow_apple = 10;

    // Seed explicit craft_workshop quest
    sim.state.gardenQuests = [
      {
        id: 'gq_craft_test',
        kind: 'garden',
        giverName: 'Bà Molly',
        giverTitle: 'Chủ Bếp Hang Sóc',
        giverEmoji: '🥧',
        title: 'Nướng bánh test',
        dialogue: '',
        objectiveType: 'craft_workshop',
        targetAmount: 3,
        progress: 0,
        rewardSickle: 80,
        rewardXp: 15,
        rewardTimeSand: 0,
        completed: false,
        claimed: false,
      },
    ];

    // 1. Enqueue slot 0, then enqueue + cancel waiting slot 1 repeatedly -> must yield ZERO craft_workshop progress
    const enqReal = sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie');
    expect(enqReal.ok).toBe(true);
    expect(sim.state.gardenQuests![0].progress).toBe(0);
    for (let i = 0; i < 3; i++) {
      const enqWait = sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie');
      expect(enqWait.ok).toBe(true);
      expect(sim.state.gardenQuests![0].progress).toBe(0);
      const cancel = sim.cancelWorkshopQueueSlot(bakery.uid, 1);
      expect(cancel.ok).toBe(true);
      expect(sim.state.gardenQuests![0].progress).toBe(0);
    }

    // 2. Actual completion via tickProductionToTimestamp increments craft_workshop by exactly +1
    const finishAt = bakery.workshopQueue![0].endsAt + 1000;
    sim.tickProductionToTimestamp(finishAt, true);
    expect(sim.state.gardenQuests![0].progress).toBe(1);
    expect(sim.state.stats.workshopBatchesCompleted).toBe(1);
    expect(bakery.readyFarmGoods?.length).toBe(1);

    // 3. Harvesting the finished bubble must NOT double-count craft_workshop
    const harvestOk = sim.harvestBuildingBubble(bakery.uid);
    expect(harvestOk).toBe(true);
    expect(sim.state.gardenQuests![0].progress).toBe(1);

    // 4. Harvesting non-workshop building bubbles (e.g. chicken coop) with readyFarmGoods must NOT credit craft_workshop
    const coop = sim.state.buildings.find((b) => b.itemId === 'burrow_chicken_coop');
    if (coop) {
      coop.constructEndsAt = 0;
      coop.awaitingUnveil = false;
      coop.readyFarmGoods = ['farm_egg_wool'];
      coop.readyBubbles = 1;
      sim.harvestBuildingBubble(coop.uid);
      expect(sim.state.gardenQuests![0].progress).toBe(1);
    }

    // 5. Completing activeBrew cauldron batch credits craft_workshop +1
    sim.state.supply.activeBrew = {
      goodId: 'aged_butterbeer',
      endsAt: finishAt + 10_000,
    };
    sim.tickProductionToTimestamp(finishAt + 15_000, true);
    expect(sim.state.gardenQuests![0].progress).toBe(2);
    expect(sim.state.stats.workshopBatchesCompleted).toBe(2);
  });

  it('keeps inspector recipe duration (getWorkshopRecipeDurationSec) in exact sync with enqueueWorkshopRecipe', () => {
    const sim = new ParkSimulation(createMockAudio());
    const bakery = ensureBakery(sim, { harvestCycleCount: 0 });

    const barn = sim.ensureFarmBarn();
    barn.crops.ottery_wheat = 20;
    barn.crops.burrow_apple = 10;

    // Sunny weather: slot 0 & slot 1 (slotOrder scales economic cycle)
    vi.spyOn(sim, 'getCurrentWeather').mockReturnValue(weatherSlot('sunny'));
    const preview0 = sim.getWorkshopRecipeDurationSec(bakery.uid, 'rcp_apple_pie');
    const enq0 = sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie');
    expect(enq0.ok).toBe(true);
    const actual0 = Math.round((bakery.workshopQueue![0].endsAt - bakery.workshopQueue![0].startedAt) / 1000);
    expect(actual0).toBe(preview0);

    const preview1 = sim.getWorkshopRecipeDurationSec(bakery.uid, 'rcp_apple_pie');
    expect(preview1).toBeGreaterThan(preview0);
    const enq1 = sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie');
    expect(enq1.ok).toBe(true);
    const actual1 = Math.round((bakery.workshopQueue![1].endsAt - bakery.workshopQueue![1].startedAt) / 1000);
    expect(actual1).toBe(preview1);

    // Storm weather (0.85x speed)
    vi.spyOn(sim, 'getCurrentWeather').mockReturnValue(weatherSlot('storm'));
    const previewStorm = sim.getWorkshopRecipeDurationSec(bakery.uid, 'rcp_apple_pie');
    const enq2 = sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie');
    expect(enq2.ok).toBe(true);
    const actual2 = Math.round((bakery.workshopQueue![2].endsAt - bakery.workshopQueue![2].startedAt) / 1000);
    expect(actual2).toBe(previewStorm);
  });

  it('advances multi-slot workshop queues sequentially without collapsing slot durations', () => {
    const now = 1_000_000;
    const queue: WorkshopQueueSlot[] = [
      { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now, endsAt: now + 120_000 },
      { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now + 120_000, endsAt: now + 240_000 },
      { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now + 240_000, endsAt: now + 360_000 },
    ];

    // Apply 150s reduction: slot 0 completes (120s), slot 1 loses 30s (90s left, preserving 120s duration for progress bar), slot 2 stays 120s long
    const changed = advanceWorkshopQueueByMs(queue, 150_000, now);
    expect(changed).toBe(true);
    expect(queue[0].endsAt).toBe(now);
    expect(queue[1].endsAt).toBe(now + 90_000);
    expect(queue[1].endsAt - queue[1].startedAt).toBe(120_000);
    expect(queue[2].startedAt).toBe(now + 90_000);
    expect(queue[2].endsAt).toBe(now + 210_000);
    expect(queue[2].endsAt - queue[2].startedAt).toBe(120_000);

    // Integration: gameplay reduction finishes slot 0 and keeps slot 1 ordered cleanly
    const sim = new ParkSimulation(createMockAudio());
    const baseNow = Date.now();
    const bakery = ensureBakery(sim, {
      workshopQueue: [
        { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: baseNow, endsAt: baseNow + 60_000 },
        { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: baseNow + 60_000, endsAt: baseNow + 180_000 },
      ],
      readyFarmGoods: [],
    });
    sim.applyConstructionReductionFromGameplay(90, 'Test Bùa Gặt');
    expect(bakery.readyFarmGoods!.length).toBe(1);
    expect(bakery.workshopQueue!.length).toBe(1);
    const remSec = Math.round((bakery.workshopQueue![0].endsAt - Date.now()) / 1000);
    expect(remSec).toBeGreaterThanOrEqual(85);
    expect(remSec).toBeLessThanOrEqual(95);
  });

  it('caps readyFarmGoods at MAX_WORKSHOP_READY_GOODS (12) on enqueue and tick so save/reload never truncates goods', () => {
    const sim = new ParkSimulation(createMockAudio());
    const now = Date.now();
    const bakery = ensureBakery(sim, {
      stars: 5,
      readyFarmGoods: Array.from({ length: MAX_WORKSHOP_READY_GOODS - 1 }, () => 'cinnamon_apple_pie'),
      workshopQueue: [
        { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now - 20_000, endsAt: now - 10_000 },
        { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now - 10_000, endsAt: now - 1_000 },
      ],
    });

    const barn = sim.ensureFarmBarn();
    barn.crops.ottery_wheat = 20;
    barn.crops.burrow_apple = 10;

    // Already at 11 ready + 2 queued >= 12: cannot enqueue more without consuming ingredients
    const blocked = sim.enqueueWorkshopRecipe(bakery.uid, 'rcp_apple_pie');
    expect(blocked.ok).toBe(false);
    expect(barn.crops.ottery_wheat).toBe(20);
    expect(barn.crops.burrow_apple).toBe(10);

    // Ticking finishes ONLY 1 slot to reach cap 12, pausing slot #2 safely in queue
    sim.tickProductionToTimestamp(now, true);
    expect(bakery.readyFarmGoods!.length).toBe(MAX_WORKSHOP_READY_GOODS);
    expect(bakery.workshopQueue!.length).toBe(1);

    // Save/reload migration preserves all 12 ready goods, queued slot, and all 12 daily quests
    const reloaded = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));
    const reloadedBakery = reloaded.buildings.find((b) => b.uid === bakery.uid)!;
    expect(reloadedBakery.readyFarmGoods?.length).toBe(MAX_WORKSHOP_READY_GOODS);
    expect(reloadedBakery.workshopQueue?.length).toBe(1);
    expect(reloaded.dailyQuests.length).toBe(12);

    // speedUpWorkshopSlot & useMorningDewPhial must NOT consume Time Sand or Morning Dew when ready tray is full (12/12)
    sim.state.timeSand = 5;
    sim.state.morningDewPhials = 3;
    bakery.workshopQueue = [
      { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now, endsAt: now + 300_000 },
    ];
    expect(sim.speedUpWorkshopSlot(bakery.uid)).toBe(false);
    expect(sim.state.timeSand).toBe(5);
    expect(sim.useMorningDewPhial(bakery.uid).ok).toBe(false);
    expect(sim.state.morningDewPhials).toBe(3);

    // speedUpWorkshopSlot on an already-finished slot (endsAt <= now) must NOT burn Time Sand
    bakery.readyFarmGoods = [];
    bakery.workshopQueue = [
      { recipeId: 'rcp_apple_pie', goodId: 'cinnamon_apple_pie', startedAt: now - 60_000, endsAt: now - 1_000 },
    ];
    expect(sim.speedUpWorkshopSlot(bakery.uid)).toBe(false);
    expect(sim.state.timeSand).toBe(5);
    expect(bakery.readyFarmGoods.length).toBe(1);
    expect(bakery.workshopQueue.length).toBe(0);
  });

  it('gives Lv.1 starter farm a burrow_apple seed so players can grow apples immediately', () => {
    const sim = new ParkSimulation(createMockAudio());
    const barn = sim.ensureFarmBarn();
    expect(barn.seeds?.burrow_apple ?? 0).toBeGreaterThanOrEqual(1);
  });

  it('gates advanced expansion garden quests by minLevel and ignores awaitingUnveil workshops', () => {
    const advancedObjectives = new Set([
      'catch_fish',
      'ship_goods',
      'harvest_mutation',
      'mine_ore',
      'goddess_offering',
      'harvest_giant',
      'upgrade_tool',
      'win_contest',
    ]);

    // Levels 1..3 must NEVER draw advanced expansion garden quests
    for (let lv = 1; lv <= 3; lv++) {
      for (let seed = 0; seed < 80; seed++) {
        const q = createGardenQuest(lv, seed, { hasWorkshop: true, hasPasture: true, hasRiverBoat: true });
        expect(advancedObjectives.has(q.objectiveType)).toBe(false);
      }
    }

    // Level 12 can draw advanced expansion garden quests
    const seenAtLv12 = new Set<string>();
    for (let seed = 0; seed < 120; seed++) {
      const q = createGardenQuest(12, seed, { hasWorkshop: true, hasPasture: true, hasRiverBoat: true });
      if (advancedObjectives.has(q.objectiveType)) seenAtLv12.add(q.objectiveType);
    }
    expect(seenAtLv12.size).toBeGreaterThanOrEqual(4);

    // awaitingUnveil workshop must not mark hasWorkshop=true; unveiled workshop marks true
    const sim = new ParkSimulation(createMockAudio());
    const bakery = ensureBakery(sim, { awaitingUnveil: true });
    expect(questsGetGardenContext(sim).hasWorkshop).toBe(false);
    bakery.awaitingUnveil = false;
    expect(questsGetGardenContext(sim).hasWorkshop).toBe(true);
  });

  it('retroactively credits high-chapter story quests and provides context-aware routing previews/actions', () => {
    const sim = new ParkSimulation(createMockAudio());
    ensureBakery(sim);
    sim.state.stats.workshopBatchesCompleted = 65;
    sim.state.stats.farmHarvestsCount = 200;
    sim.ensureFarmBarn().ordersDelivered = 55;

    // 1. Retroactive craft_workshop story quest
    const idxCraft = STORY_QUESTS.findIndex((q) => q.id === 'story_15d_craft_60');
    expect(idxCraft).toBeGreaterThan(0);
    sim.state.storyQuestIndex = idxCraft;
    delete sim.state.storyQuestProgress['story_15d_craft_60'];
    const storyCraft = sim.getActiveStoryQuest()!;
    expect(storyCraft.id).toBe('story_15d_craft_60');
    expect(storyCraft.completed).toBe(true);
    expect(storyCraft.progress).toBeGreaterThanOrEqual(60);

    // 2. Retroactive harvest_crops story quest
    const idxHarvest = STORY_QUESTS.findIndex((q) => q.id === 'story_16c_harvest_crops_180');
    expect(idxHarvest).toBeGreaterThan(0);
    sim.state.storyQuestIndex = idxHarvest;
    delete sim.state.storyQuestProgress['story_16c_harvest_crops_180'];
    const storyHarvest = sim.getActiveStoryQuest()!;
    expect(storyHarvest.completed).toBe(true);

    // 3. Retroactive fulfill_owl_order story quest
    const idxOwl = STORY_QUESTS.findIndex((q) => q.id === 'story_18d_owl_orders_50');
    expect(idxOwl).toBeGreaterThan(0);
    sim.state.storyQuestIndex = idxOwl;
    delete sim.state.storyQuestProgress['story_18d_owl_orders_50'];
    const storyOwl = sim.getActiveStoryQuest()!;
    expect(storyOwl.completed).toBe(true);

    // 4. Context-aware CTA routing for non-build story steps (not always open_match3!)
    sim.state.stats.workshopBatchesCompleted = 0;
    sim.state.storyQuestIndex = idxCraft;
    delete sim.state.storyQuestProgress['story_15d_craft_60'];
    const previewCraft = sim.getStoryAutoActionPreview();
    expect(previewCraft.kind).toBe('go_workshop');
    const actCraft = sim.completeStoryStepWithStar();
    expect(actCraft.ok).toBe(false);
    expect(actCraft.reason).toBe('go_workshop');
    expect(actCraft.targetUid).toBeTruthy();

    sim.ensureFarmBarn().ordersDelivered = 0;
    sim.state.storyQuestIndex = idxOwl;
    delete sim.state.storyQuestProgress['story_18d_owl_orders_50'];
    expect(sim.getStoryAutoActionPreview().kind).toBe('open_orders');
    expect(sim.completeStoryStepWithStar().reason).toBe('open_orders');

    sim.state.stats.farmHarvestsCount = 0;
    sim.state.storyQuestIndex = idxHarvest;
    delete sim.state.storyQuestProgress['story_16c_harvest_crops_180'];
    expect(sim.getStoryAutoActionPreview().kind).toBe('go_farm');
    expect(sim.completeStoryStepWithStar().reason).toBe('go_farm');
  });

  it('wires craft_workshop daily quest, owlQuests bulk claim, finance ledger, owl order total sickle, and helper quests', () => {
    const dailies = createDailyQuests(5, '2026-12-03');
    expect(dailies.length).toBe(12);
    expect(dailies[2].objectiveType).toBe('craft_workshop');

    const sim = new ParkSimulation(createMockAudio());
    // Mark 1 owlQuest and 1 dailyQuest ready
    const owlQ = sim.state.owlQuests[0];
    const oldOwlId = owlQ.id;
    owlQ.progress = owlQ.targetAmount;
    owlQ.completed = true;
    owlQ.claimed = false;

    const dailyQ = sim.state.dailyQuests[2];
    dailyQ.progress = dailyQ.targetAmount;
    dailyQ.completed = true;
    dailyQ.claimed = false;

    const revBefore = sim.state.finance.harvestRevenue;
    const res = sim.claimAllReadyQuests();
    expect(res.claimedCount).toBe(2);
    expect(sim.state.finance.harvestRevenue).toBe(revBefore + owlQ.rewardSickle + dailyQ.rewardSickle);
    // owlQuest was auto-refilled
    expect(sim.state.owlQuests[0].id).not.toBe(oldOwlId);
    expect(sim.state.owlQuests[0].claimed).toBe(false);

    // fulfillFarmOwlOrder credits totalOrderSickle (including 3-order delivery streak +20% bonus) to harvest_galleons
    const barn = sim.ensureFarmBarn();
    barn.deliveryStreak = 2; // next delivery hits 3-order streak (+20% Sickle)
    const order = barn.owlOrders[0];
    for (const req of order.requirements) {
      addBarnItem(sim, req.itemId, req.qty + 5);
    }
    sim.state.gardenQuests = [
      {
        id: 'gq_sickle_test',
        kind: 'garden',
        giverName: 'Hagrid',
        giverTitle: 'Người Giữ Khóa & Vườn',
        giverEmoji: '🪙',
        title: 'Thu Sickle',
        dialogue: '',
        objectiveType: 'harvest_galleons',
        targetAmount: 99_999,
        progress: 0,
        rewardSickle: 50,
        rewardXp: 10,
        rewardTimeSand: 0,
        completed: false,
        claimed: false,
      },
    ];
    const expectedStreakBonus = Math.max(4, Math.round(order.rewardSickle * 0.2));
    const expectedMinWithStreak = order.rewardSickle + expectedStreakBonus;
    const fulfillRes = sim.fulfillFarmOwlOrder(order.id);
    expect(fulfillRes.ok).toBe(true);
    expect(sim.state.gardenQuests![0].progress).toBeGreaterThanOrEqual(expectedMinWithStreak);

    // Farm Helper auto-collection credits stats.totalSickleHarvested and harvest_galleons
    const helperNow = Date.now();
    barn.farmHelperEndsAt = helperNow + 600_000;
    const bakery = ensureBakery(sim, {
      readyFarmGoods: ['cinnamon_apple_pie'],
      storedSickle: 45,
      readyBubbles: 1,
    });
    expect(bakery.uid).toBeTruthy();
    const totalSickleBefore = sim.state.stats.totalSickleHarvested;
    const questSickleBefore = sim.state.gardenQuests![0].progress;
    const helperRes = tickFarmHelperAutoTend(sim, helperNow, true);
    expect(helperRes.collectedGoods).toBeGreaterThanOrEqual(1);
    expect(sim.state.stats.totalSickleHarvested).toBe(totalSickleBefore + 45);
    expect(sim.state.gardenQuests![0].progress).toBe(questSickleBefore + 45);
  });

  it('enforces 15/day cap on Garden Quests (VN midnight reset) while preserving unclaimed slots for next day', () => {
    const day1 = Date.UTC(2026, 11, 3, 5, 0, 0); // 12:00 VN on 2026-12-03
    const day2 = Date.UTC(2026, 11, 4, 5, 0, 0); // 12:00 VN on 2026-12-04

    vi.useFakeTimers();
    vi.setSystemTime(day1);
    try {
      const sim = new ParkSimulation(createMockAudio());

      // Claim 14 quests sequentially -> all succeed
      for (let i = 0; i < GARDEN_QUEST_DAILY_LIMIT - 1; i++) {
        const q = sim.ensureGardenQuests()[0];
        q.progress = q.targetAmount;
        q.completed = true;
        expect(sim.claimQuest(q.id, day1)).toBe(true);
      }

      // At 14/15 with 2 completed quests: readyCount is capped to 1 remaining, claimAllReadyQuests claims ONLY 1
      const gList = sim.ensureGardenQuests();
      gList[0].progress = gList[0].targetAmount;
      gList[0].completed = true;
      gList[1].progress = gList[1].targetAmount;
      gList[1].completed = true;
      const savedSecondId = gList[1].id;

      const sumBeforeCap = sim.getGardenQuestSummary(day1);
      expect(sumBeforeCap.dailyClaimed).toBe(GARDEN_QUEST_DAILY_LIMIT - 1);
      expect(sumBeforeCap.dailyRemaining).toBe(1);
      expect(sumBeforeCap.readyCount).toBe(1);

      const bulk = sim.claimAllReadyQuests(day1);
      expect(bulk.claimedCount).toBe(1);

      // Now at 15/15: blocked from claiming, rerolling, and advancing garden quest progress
      const sumCapped = sim.getGardenQuestSummary(day1);
      expect(sumCapped.dailyClaimed).toBe(GARDEN_QUEST_DAILY_LIMIT);
      expect(sumCapped.dailyRemaining).toBe(0);
      expect(sumCapped.dailyLimitReached).toBe(true);
      expect(sumCapped.readyCount).toBe(0);
      expect(sim.claimQuest(savedSecondId, day1)).toBe(false);
      expect(sim.rerollGardenQuest(sim.ensureGardenQuests()[0].id, day1).ok).toBe(false);

      // While capped today, recordQuestProgress pauses garden slots but still credits dailyQuests
      const slot0 = sim.ensureGardenQuests()[0];
      slot0.objectiveType = 'craft_workshop';
      slot0.progress = 0;
      slot0.completed = false;
      const dailyCraftBefore = sim.state.dailyQuests[2].progress;
      sim.recordQuestProgress('craft_workshop', undefined, 1);
      expect(slot0.progress).toBe(0);
      expect(sim.state.dailyQuests[2].progress).toBe(dailyCraftBefore + 1);

      // Save/reload preserves gardenQuestDaily counter
      const reloaded = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));
      expect(reloaded.gardenQuestDaily?.claimedCount).toBe(GARDEN_QUEST_DAILY_LIMIT);

      // Next VN day resets daily counter and immediately allows claiming preserved quest from yesterday
      vi.setSystemTime(day2);
      const sumDay2 = sim.getGardenQuestSummary(day2);
      expect(sumDay2.dailyClaimed).toBe(0);
      expect(sumDay2.dailyLimitReached).toBe(false);
      expect(sumDay2.readyCount).toBeGreaterThanOrEqual(1);
      expect(sim.claimQuest(savedSecondId, day2)).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it('enforces 15/day cap on Multitask Event Board (VN midnight reset) while keeping lifetime completedCount', () => {
    const sim = new ParkSimulation(createMockAudio());
    const day1 = Date.UTC(2026, 11, 3, 5, 0, 0); // 12:00 VN on 2026-12-03
    const day2 = Date.UTC(2026, 11, 4, 5, 0, 0); // 12:00 VN on 2026-12-04

    // Complete & claim 15 multitask slots on day 1
    for (let i = 0; i < MULTITASK_DAILY_LIMIT; i++) {
      const board = sim.ensureMultitaskBoard(day1);
      const slot = board.slots[0];
      sim.recordMultitaskProgress(slot.kind, slot.target, day1);
      const claim = sim.claimMultitaskSlot(0, day1);
      expect(claim.ok).toBe(true);
    }

    const boardCapped = sim.ensureMultitaskBoard(day1);
    const stCapped = getMultitaskDailyStatus(boardCapped, false);
    expect(boardCapped.completedCount).toBe(MULTITASK_DAILY_LIMIT);
    expect(stCapped.dailyClaimed).toBe(MULTITASK_DAILY_LIMIT);
    expect(stCapped.dailyRemaining).toBe(0);
    expect(stCapped.limitReached).toBe(true);

    // Progress, claim, and trash are all blocked once 15/15 is reached
    const nextSlot = boardCapped.slots[0];
    const progBlocked = sim.recordMultitaskProgress(nextSlot.kind, nextSlot.target, day1);
    expect(progBlocked.updatedSlots.length).toBe(0);
    expect(nextSlot.progress).toBe(0);
    nextSlot.progress = nextSlot.target;
    expect(sim.claimMultitaskSlot(0, day1).ok).toBe(false);
    expect(sim.trashMultitaskSlot(0, day1).ok).toBe(false);

    // Save/reload preserves multitaskBoard.dailyCompletedCount
    const reloaded = migrateLoadedState(JSON.parse(JSON.stringify(sim.state)));
    expect(reloaded.multitaskBoard?.dailyCompletedCount).toBe(MULTITASK_DAILY_LIMIT);

    // Next VN day resets dailyCompletedCount to 0 while retaining lifetime completedCount = 15
    const boardDay2 = sim.ensureMultitaskBoard(day2);
    const stDay2 = getMultitaskDailyStatus(boardDay2, false);
    expect(stDay2.dailyClaimed).toBe(0);
    expect(stDay2.limitReached).toBe(false);
    expect(boardDay2.completedCount).toBe(MULTITASK_DAILY_LIMIT);
    expect(sim.claimMultitaskSlot(0, day2).ok).toBe(true);
    expect(boardDay2.completedCount).toBe(MULTITASK_DAILY_LIMIT + 1);
    expect(boardDay2.dailyCompletedCount).toBe(1);
  });
});
