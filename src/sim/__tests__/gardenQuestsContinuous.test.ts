import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createDailyQuests,
  createInitialGardenQuests,
  createOwlOrderQuest,
  GARDEN_QUEST_MILESTONE_EVERY,
  GARDEN_QUEST_REROLL_COOLDOWN_MS,
  GARDEN_QUEST_SLOTS,
  STORY_QUESTS,
} from '../../data/quests';
import { MagicalAudio } from '../../engine/audio';
import { ParkSimulation } from '../simulation';
import { migrateLoadedState } from '../simulationData';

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

describe('Continuous Pure-Gardening Quests (Làm Vườn Liên Hoàn)', () => {
  beforeEach(() => {
    storageMap.clear();
  });

  it('initializes 4 distinct pure-gardening slots, daily quests, and preserves 120 story quests', () => {
    const sim = new ParkSimulation(createMockAudio());
    expect(STORY_QUESTS.length).toBe(120);

    const summary = sim.getGardenQuestSummary();
    expect(summary.quests.length).toBe(GARDEN_QUEST_SLOTS);
    expect(summary.completedTotal).toBe(0);
    expect(summary.streakToChest).toBe(0);
    expect(summary.milestoneEvery).toBe(GARDEN_QUEST_MILESTONE_EVERY);

    const objectives = new Set(summary.quests.map((q) => q.objectiveType));
    expect(objectives.size).toBe(GARDEN_QUEST_SLOTS);
    for (const q of summary.quests) {
      expect(q.kind).toBe('garden');
      expect(q.objectiveType).not.toBe('win_minigame');
      expect(q.objectiveType).not.toBe('upgrade_star');
    }

    const dailies = createDailyQuests(5, '2026-11-28');
    expect(dailies.length).toBe(12);
    expect(dailies.slice(4, 8).map((q) => q.objectiveType)).toEqual([
      'harvest_crops',
      'plant_crops',
      'harvest_pastures',
      'fulfill_owl_order',
    ]);

    // Seed 4 remains minigame for backward compatibility, while 8/10 seeds are gardening
    expect(createOwlOrderQuest(5, 4).objectiveType).toBe('win_minigame');
    let gardeningCount = 0;
    for (let s = 0; s < 10; s++) {
      if (createOwlOrderQuest(5, s).objectiveType !== 'win_minigame') gardeningCount++;
    }
    expect(gardeningCount).toBe(8);
  });

  it('advances gardening quests on crop plant/water/harvest, pasture harvest, and guards against 0s tile spam', () => {
    const sim = new ParkSimulation(createMockAudio());
    const plot = sim.state.buildings.find((b) => b.itemId === 'farmland_plot')!;
    const pasture = sim.state.buildings.find((b) => b.itemId === 'burrow_animal_pasture')!;
    const now = Date.now();

    // Put explicit gardening quests for plant, water, harvest_crops, harvest_pastures
    sim.state.gardenQuests = [
      { ...createInitialGardenQuests(1)[0], id: 'gq_plant', objectiveType: 'plant_crops', targetAmount: 2, progress: 0, completed: false, claimed: false },
      { ...createInitialGardenQuests(1)[1], id: 'gq_water', objectiveType: 'water_crops', targetAmount: 1, progress: 0, completed: false, claimed: false },
      { ...createInitialGardenQuests(1)[2], id: 'gq_harvest', objectiveType: 'harvest_crops', targetAmount: 1, progress: 0, completed: false, claimed: false },
      { ...createInitialGardenQuests(1)[3], id: 'gq_pasture', objectiveType: 'harvest_pastures', targetAmount: 1, progress: 0, completed: false, claimed: false },
    ];

    // Clear plot, plant -> advances plant_crops by 1
    plot.cropId = undefined;
    plot.cropReadyAt = undefined;
    sim.addCropSeeds('ottery_wheat', 5);
    const plant1 = sim.plantCropOnPlot(plot.uid, 'ottery_wheat');
    expect(plant1.ok).toBe(true);
    expect(sim.state.gardenQuests[0].progress).toBe(1);

    // Water -> advances water_crops by 1
    plot.cropWateredBoost = false;
    plot.cropReadyAt = now + 60_000;
    const water1 = sim.waterCropPlot(plot.uid);
    expect(water1.ok).toBe(true);
    expect(sim.state.gardenQuests[1].progress).toBe(1);
    expect(sim.state.gardenQuests[1].completed).toBe(true);

    // Instant re-plant spam on the SAME tile within 45s must NOT increment plant_crops
    plot.cropId = undefined;
    plot.cropReadyAt = undefined;
    sim.plantCropOnPlot(plot.uid, 'ottery_wheat');
    expect(sim.state.gardenQuests[0].progress).toBe(1);

    // Harvest ripe crop -> advances harvest_crops
    plot.cropReadyAt = now - 1000;
    const harv1 = sim.harvestCropPlot(plot.uid);
    expect(harv1.ok).toBe(true);
    expect(sim.state.gardenQuests[2].progress).toBe(1);
    expect(sim.state.gardenQuests[2].completed).toBe(true);

    // Harvest ripe pasture -> advances harvest_pastures
    pasture.pastureAnimalId = 'burrow_hen';
    pasture.pastureReadyAt = now - 1000;
    const ph1 = sim.harvestAnimalPasture(pasture.uid);
    expect(ph1.ok).toBe(true);
    expect(sim.state.gardenQuests[3].progress).toBe(1);
    expect(sim.state.gardenQuests[3].completed).toBe(true);
  });

  it('auto-refills endlessly on claim, grants Farm Score XP, and awards 5-quest streak bonus chest including +2 Magic Stars', () => {
    const sim = new ParkSimulation(createMockAudio());
    const dewBefore = sim.state.morningDewPhials ?? 0;
    const compostBefore = sim.state.herbalCompost ?? 0;
    const sandBefore = sim.state.timeSand;
    const starsBefore = sim.state.match3.stars;

    for (let i = 0; i < GARDEN_QUEST_MILESTONE_EVERY; i++) {
      const q = sim.ensureGardenQuests()[0];
      const oldId = q.id;
      q.progress = q.targetAmount;
      q.completed = true;
      const farmXpBefore = sim.getFarmScoreSummary().totalSeasonXp;
      const ok = sim.claimQuest(oldId);
      expect(ok).toBe(true);
      // Immediately replaced with a fresh distinct quest
      expect(sim.state.gardenQuests![0].id).not.toBe(oldId);
      expect(sim.state.gardenQuests![0].completed).toBe(false);
      expect(sim.getFarmScoreSummary().totalSeasonXp).toBeGreaterThan(farmXpBefore);
    }

    const summary = sim.getGardenQuestSummary();
    expect(summary.completedTotal).toBe(GARDEN_QUEST_MILESTONE_EVERY);
    expect(summary.streakToChest).toBe(0);
    // 5-quest milestone chest granted +2 Magic Stars, +1 dew, +2 compost, +>=1 sand
    expect(sim.state.match3.stars).toBeGreaterThanOrEqual(starsBefore + 2);
    expect(sim.state.morningDewPhials).toBe(dewBefore + 1);
    expect(sim.state.herbalCompost).toBeGreaterThanOrEqual(compostBefore + 2);
    expect(sim.state.timeSand).toBeGreaterThanOrEqual(sandBefore + 1);
  });

  it('awards +1 Magic Star per Farm Score Milestone and mirrors it safely while visiting a neighbor', () => {
    const sim = new ParkSimulation(createMockAudio());
    const starsStart = sim.state.match3.stars;
    const now = Date.UTC(2026, 10, 21, 10, 0, 0);

    // Clear 1 Farm Score Milestone -> +1 Magic Star
    const out1 = sim.recordFarmScoreAction('owl_order', {
      pointsOverride: 100,
      nowMs: now,
      silentToast: true,
    });
    expect(out1.milestonesClearedDelta).toBe(1);
    expect(out1.rewardStars).toBe(1);
    expect(sim.state.match3.stars).toBe(starsStart + 1);

    // Visiting a neighbor & clearing a milestone via neighbor_help must persist +1 Magic Star cleanly
    const homeState = sim.state;
    const visitClone = structuredClone(homeState);
    sim.homeStateWhileVisiting = homeState;
    sim.state = visitClone;
    sim.activeVisitNeighborId = 'hagrid_valley';
    const starsBeforeHelp = homeState.match3.stars;
    const out2 = sim.recordFarmScoreAction('neighbor_help', {
      pointsOverride: 100,
      nowMs: now + 5000,
      silentToast: true,
    });
    expect(out2.milestonesClearedDelta).toBe(1);
    expect(out2.rewardStars).toBe(1);
    expect(homeState.match3.stars).toBe(starsBeforeHelp + 1);
    expect(sim.state.match3.stars).toBe(starsBeforeHelp + 1);
    sim.state = homeState;
    sim.homeStateWhileVisiting = null;
    sim.activeVisitNeighborId = null;
    expect(sim.state.match3.stars).toBe(starsBeforeHelp + 1);
  });

  it('claims all ready Garden, Story, and Daily quests in 1 call via claimAllReadyQuests and refills Garden slots', () => {
    const sim = new ParkSimulation(createMockAudio());
    const gList = sim.ensureGardenQuests();
    const oldGardenId0 = gList[0].id;
    const oldGardenId1 = gList[1].id;
    gList[0].progress = gList[0].targetAmount;
    gList[0].completed = true;
    gList[1].progress = gList[1].targetAmount;
    gList[1].completed = true;

    // Also mark 2 Daily Quests ready
    sim.state.dailyQuests[0].progress = sim.state.dailyQuests[0].targetAmount;
    sim.state.dailyQuests[0].completed = true;
    sim.state.dailyQuests[4].progress = sim.state.dailyQuests[4].targetAmount;
    sim.state.dailyQuests[4].completed = true;

    const sickleBefore = sim.state.galleons;
    const res = sim.claimAllReadyQuests();
    expect(res.claimedCount).toBe(4);
    expect(res.totalSickle).toBeGreaterThan(0);
    expect(res.totalXp).toBeGreaterThan(0);
    expect(res.totalFarmXp).toBeGreaterThan(0);
    expect(sim.state.galleons).toBeGreaterThanOrEqual(sickleBefore + res.totalSickle);

    // Both claimed garden slots refilled immediately with fresh uncompleted quests
    expect(sim.state.gardenQuests![0].id).not.toBe(oldGardenId0);
    expect(sim.state.gardenQuests![0].completed).toBe(false);
    expect(sim.state.gardenQuests![1].id).not.toBe(oldGardenId1);
    expect(sim.state.gardenQuests![1].completed).toBe(false);

    // Both daily quests marked claimed
    expect(sim.state.dailyQuests[0].claimed).toBe(true);
    expect(sim.state.dailyQuests[4].claimed).toBe(true);

    // Second call with nothing ready is a clean no-op
    expect(sim.claimAllReadyQuests().claimedCount).toBe(0);
  });

  it('supports rerolling an active garden quest with 2-minute cooldown and migrates legacy saves cleanly', () => {
    const sim = new ParkSimulation(createMockAudio());
    const t0 = 1_700_000_000_000;
    const first = sim.ensureGardenQuests()[0];
    const oldId = first.id;
    const oldObj = first.objectiveType;

    const r1 = sim.rerollGardenQuest(oldId, t0);
    expect(r1.ok).toBe(true);
    const next = sim.state.gardenQuests![0];
    expect(next.id).not.toBe(oldId);
    expect(next.objectiveType).not.toBe(oldObj);

    // Immediate second reroll blocked by cooldown
    const r2 = sim.rerollGardenQuest(next.id, t0 + 10_000);
    expect(r2.ok).toBe(false);

    // After 2-minute cooldown succeeds again
    const r3 = sim.rerollGardenQuest(next.id, t0 + GARDEN_QUEST_REROLL_COOLDOWN_MS + 1000);
    expect(r3.ok).toBe(true);

    // Legacy save without gardenQuests gets cleanly backfilled on migration
    const legacyRaw = structuredClone(sim.state);
    delete legacyRaw.gardenQuests;
    delete legacyRaw.gardenQuestSeed;
    delete legacyRaw.gardenQuestsCompleted;
    const migrated = migrateLoadedState(legacyRaw);
    expect(migrated.gardenQuests?.length).toBe(GARDEN_QUEST_SLOTS);
  });
});
