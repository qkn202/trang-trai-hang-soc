import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCatalogItem } from '../../data/catalog';
import {
  getLevelInfo,
  getPlayerTitle,
  getRoadmapMilestoneLevels,
  getWinsRequiredForNextLevel,
  LEVELS,
  MAX_LEVEL,
} from '../../data/levels';
import { getItemPuzzleStarCost } from '../../data/match3Levels';
import {
  createDailyQuests,
  createGardenQuest,
  createOwlOrderQuest,
  effectiveQuestScaleLevel,
  STORY_CHAPTER_TITLES_VI,
  STORY_QUESTS,
} from '../../data/quests';
import { SPRITE_KEYS } from '../../engine/spriteLoader';
import { isGlossyUntoonedSprite } from '../../engine/toon';
import { ParkSimulation } from '../simulation';
import { setFarmStore } from '../simulationLifecycle';
import { getFarmHarvestChestXp } from '../simulationData';
import type { MagicalAudio } from '../../engine/audio';

const NEW_HP_LANDMARKS = [
  { id: 'hp_ollivanders_wand_shop', unlockLevel: 150, stars: 150 },
  { id: 'hp_weasleys_wizard_wheezes', unlockLevel: 300, stars: 220 },
  { id: 'hp_hogwarts_express_station', unlockLevel: 500, stars: 300 },
  { id: 'hp_gringotts_vault_hall', unlockLevel: 1000, stars: 420 },
  { id: 'hp_potions_apothecary_tower', unlockLevel: 1777, stars: 560 },
  { id: 'hp_quidditch_pitch_pavilion', unlockLevel: 2777, stars: 720 },
  { id: 'hp_astronomy_observatory_tower', unlockLevel: 4777, stars: 920 },
  { id: 'hp_hogwarts_grand_castle', unlockLevel: 7777, stars: 1200 },
] as const;

function createMockAudio(): MagicalAudio {
  return {
    playClick: vi.fn(),
    playPlace: vi.fn(),
    playCoins: vi.fn(),
    playLevelUp: vi.fn(),
    playFanfare: vi.fn(),
    playError: vi.fn(),
    playOwl: vi.fn(),
    playHarvestBubble: vi.fn(),
    playFirework: vi.fn(),
    playSpell: vi.fn(),
    playMatchGem: vi.fn(),
    playMatchCombo: vi.fn(),
    playBoostBlast: vi.fn(),
    playWinFanfare: vi.fn(),
    playLoseTone: vi.fn(),
    playBuildHammer: vi.fn(),
    playRibbonCut: vi.fn(),
    playWaterSplash: vi.fn(),
    playSickleSwish: vi.fn(),
    playSeedPop: vi.fn(),
    playAnimalSound: vi.fn(),
    setEnabled: vi.fn(),
    setBgmEnabled: vi.fn(),
    setVolumes: vi.fn(),
    setMood: vi.fn(),
    unlock: vi.fn(),
    syncBgm: vi.fn(),
  } as unknown as MagicalAudio;
}

describe('Farm Level 7.777 Expansion, 8 New Canon HP Landmarks & Chapters 11-14 Quests', () => {
  let savedJson: string | null = null;

  beforeEach(() => {
    savedJson = null;
    setFarmStore({
      read: () => savedJson,
      write: (v) => {
        savedJson = v;
      },
    });
  });

  it('supports farm progression all the way to MAX_LEVEL = 777.777 with smooth titles, roadmap filtering & hard cap', () => {
    expect(MAX_LEVEL).toBe(777_777);
    expect(LEVELS.length).toBe(777_777);
    expect(getLevelInfo(7777).level).toBe(7777);
    expect(getLevelInfo(777_777).level).toBe(777_777);
    expect(getLevelInfo(999_999).level).toBe(777_777);
    expect(getPlayerTitle(777)).toContain('777');
    expect(getPlayerTitle(7777)).toContain('7.777');
    expect(getPlayerTitle(777_777)).toContain('777.777');

    // Roadmap milestones stay compact & fast O(1) across all 4 era filters (never 777,777 raw DOM cards)
    const allMs = getRoadmapMilestoneLevels(1, 'all');
    const classicMs = getRoadmapMilestoneLevels(1, 'classic');
    const prestigeMs = getRoadmapMilestoneLevels(500, 'prestige');
    const legendMs = getRoadmapMilestoneLevels(777_777, 'legend');
    expect(allMs.length).toBeLessThan(120);
    expect(classicMs.every((m) => m.level <= 100)).toBe(true);
    expect(prestigeMs.every((m) => m.level > 100 && m.level <= 1000)).toBe(true);
    expect(legendMs.every((m) => m.level > 1000 && m.level <= 777_777)).toBe(true);
    expect(legendMs.some((m) => m.level === 7777)).toBe(true);
    expect(legendMs.some((m) => m.level === 777_777)).toBe(true);

    // Pure-gardening XP chests can level past Lv.100 and cleanly cap at Lv.777.777
    const sim = new ParkSimulation(createMockAudio());
    sim.state.sandboxMode = false;
    sim.state.level = 100;
    sim.state.xp = 0;
    sim.state.farmChestXp = 0;
    sim.state.puzzleLevelWinsProgress = getWinsRequiredForNextLevel(100) - 1;
    sim.addXp(getFarmHarvestChestXp(100));
    expect(sim.state.level).toBe(101);

    sim.state.level = 777_776;
    sim.state.xp = 0;
    sim.state.farmChestXp = 0;
    sim.state.puzzleLevelWinsProgress = getWinsRequiredForNextLevel(777_776) - 1;
    sim.addXp(getFarmHarvestChestXp(777_776) * 3);
    expect(sim.state.level).toBe(777_777);
    expect(sim.state.puzzleLevelWinsProgress).toBe(0);
  });

  it('registers all 8 new Canon HP buildings with valid Plinth-Free WebP sprites <= 150 KB and places them in preview=7777', async () => {
    const fsMod = await import(/* @vite-ignore */ ('node:' + 'fs')) as {
      existsSync: (p: string) => boolean;
      statSync: (p: string) => { size: number };
    };
    const pathMod = await import(/* @vite-ignore */ ('node:' + 'path')) as {
      resolve: (...parts: string[]) => string;
      join: (...parts: string[]) => string;
    };
    const proc = (globalThis as unknown as { process: { cwd: () => string } }).process;
    const spriteSet = new Set<string>(SPRITE_KEYS);
    const spritesDir = pathMod.resolve(proc.cwd(), 'public', 'sprites');

    for (const spec of NEW_HP_LANDMARKS) {
      const item = getCatalogItem(spec.id);
      expect(item, `Missing catalog item ${spec.id}`).toBeDefined();
      expect(item!.unlockLevel).toBe(spec.unlockLevel);
      expect(item!.spriteKey).toBe(spec.id);
      expect(getItemPuzzleStarCost(item!)).toBe(spec.stars);
      expect(spriteSet.has(spec.id)).toBe(true);
      expect(isGlossyUntoonedSprite(spec.id)).toBe(true);

      const filePath = pathMod.join(spritesDir, `${spec.id}.webp`);
      expect(fsMod.existsSync(filePath), `Missing WebP ${filePath}`).toBe(true);
      expect(fsMod.statSync(filePath).size).toBeLessThanOrEqual(150 * 1024);
    }

    // Headmaster Lv.7777 preview showcases all 8 new Hogwarts landmarks cleanly on the map
    const sim = new ParkSimulation(createMockAudio());
    sim.toggleHeadmasterPreview(7777);
    expect(sim.state.level).toBe(7777);
    const placedIds = new Set(sim.state.buildings.map((b) => b.itemId));
    for (const spec of NEW_HP_LANDMARKS) {
      expect(placedIds.has(spec.id), `Expected preview=7777 to place ${spec.id}`).toBe(true);
    }
  });

  it('expands story quests to 20 chapters (120 quests) covering all 8 new landmarks and keeps Lv.7777 repeatable quests balanced', () => {
    expect(STORY_QUESTS.length).toBe(120);
    const ids = new Set(STORY_QUESTS.map((q) => q.id));
    expect(ids.size).toBe(120);

    for (let ch = 1; ch <= 20; ch++) {
      expect(STORY_CHAPTER_TITLES_VI[ch]).toBeTruthy();
      expect(STORY_QUESTS.filter((q) => q.chapter === ch).length).toBe(6);
    }

    for (const q of STORY_QUESTS) {
      if (q.objectiveType === 'build_item' && q.targetId) {
        expect(getCatalogItem(q.targetId), `Missing story quest target ${q.targetId}`).toBeDefined();
      }
      if (q.objectiveType === 'reach_level') {
        expect(q.targetAmount).toBeLessThanOrEqual(MAX_LEVEL);
      }
    }

    // Every single one of the 8 new buildings has a dedicated story quest
    const storyBuildTargets = new Set(
      STORY_QUESTS.filter((q) => q.objectiveType === 'build_item').map((q) => q.targetId)
    );
    for (const spec of NEW_HP_LANDMARKS) {
      expect(storyBuildTargets.has(spec.id), `Missing story quest for ${spec.id}`).toBe(true);
    }

    // Scaling preserves Lv.1..100 identically and keeps Lv.7777 & Lv.777777 repeatable targets reasonable
    expect(effectiveQuestScaleLevel(1)).toBe(1);
    expect(effectiveQuestScaleLevel(100)).toBe(100);
    expect(effectiveQuestScaleLevel(7777)).toBeLessThan(420);
    expect(effectiveQuestScaleLevel(777_777)).toBeLessThan(700);

    const gq = createGardenQuest(777_777, 12, { hasWorkshop: true, hasPasture: true, hasRiverBoat: true });
    expect(gq.targetAmount).toBeGreaterThan(0);
    expect(gq.targetAmount).toBeLessThan(2000);
    const oq = createOwlOrderQuest(777_777, 3);
    expect(oq.targetAmount).toBeGreaterThan(0);
    expect(oq.targetAmount).toBeLessThan(3000);
    const dailies = createDailyQuests(777_777, '2026-12-01');
    expect(dailies.length).toBeGreaterThanOrEqual(5);
    expect(dailies.every((d) => Number.isFinite(d.rewardSickle) && d.rewardSickle > 0)).toBe(true);
  });
});
