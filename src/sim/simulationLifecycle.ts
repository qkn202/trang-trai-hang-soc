// Tách tự động từ src/sim/simulation.ts (P0.2 — tách god file theo domain).
// Pattern delegation: hàm nhận `sim` để giữ nguyên state, không đổi hành vi gameplay.

import { FARM_CROPS, getCatalogItem } from '../data/catalog';
import { MAX_LEVEL } from '../data/levels';
import { HOUSES } from '../data/names';
import { createDailyQuests, createOwlOrderQuest, STORY_QUESTS } from '../data/quests';
import { createInitialSupplyState } from '../data/synergiesAndSupply';
import { CREATURE_SPECIES_PROFILES } from '../data/suitcase';
import {
  MAX_MATCH3_HEARTS,
  MAX_MATCH3_STAGE,
  MAX_MINIGAME_STAGE,
  TOTAL_MINIGAME_STAGES,
} from '../data/match3Levels';
import { ZONES } from '../data/zones';
import { MagicalAudio } from '../engine/audio';
import {
  CreatureMorphVariant,
  FarmCropId,
  FestivalType,
  GameState,
  PastureAnimalId,
  OfflineReport,
  WeatherForecastSlot,
  WeatherKind,
} from '../types/game';
import {
  captureEconomyBaseline,
  verifyFarmEconomyDelta,
} from './economyIntegrity';
import { prepareGameStateForPersistence, syncNeighborSocialDailyReset } from './neighborSocial';
import { JIGSAW_PAINTINGS } from './puzzleShared';
import {
  MAX_PHOENIX_TALISMANS,
  createInitialFarmBarnState,
  createInitialGameState,
  getLocalDateKey,
  isSandboxRuntimeAllowed,
  migrateLoadedState,
  SAVE_KEY,
} from './simulationData';
import type { ParkSimulation } from './simulation';

/** Where the farm is kept. HPVN (main.ts) swaps in the server save before the simulation starts;
 *  the default (unit tests) is the browser's storage. */
export interface FarmStore { read(): string | null; write(json: string): void }
let farmStore: FarmStore = {
  read: () => globalThis.localStorage?.getItem(SAVE_KEY) ?? null,
  write: (json) => globalThis.localStorage?.setItem(SAVE_KEY, json),
};
export const setFarmStore = (store: FarmStore) => { farmStore = store; };

export function lifecycleLoadFromStorage(sim: ParkSimulation): GameState | null {
    try {
      const raw = farmStore.read();
      if (!raw) return null;
      const parsed = JSON.parse(raw) as GameState;
      if (!parsed || typeof parsed.level !== 'number' || !Array.isArray(parsed.buildings)) {
        return null;
      }
      return migrateLoadedState(parsed);
    } catch {
      return null;
    }
}

export function lifecycleSyncPlayerPrimitivesToHomeState(sim: ParkSimulation): void {
    if (!sim.homeStateWhileVisiting) return;
    const h = sim.homeStateWhileVisiting;
    h.level = sim.state.level;
    h.xp = sim.state.xp;
    h.galleons = sim.state.galleons;
    h.timeSand = sim.state.timeSand;
    h.phoenixTalismans = sim.state.phoenixTalismans;
    h.phoenixTalismanDaily = sim.state.phoenixTalismanDaily;
    h.quizTalismanProgress = sim.state.quizTalismanProgress;
    h.levelUpTrialCompletedLevel = sim.state.levelUpTrialCompletedLevel;
    h.puzzleLevelWinsProgress = sim.state.puzzleLevelWinsProgress;
    h.farmChestXp = sim.state.farmChestXp;
    h.farmHarvestChestsTotal = sim.state.farmHarvestChestsTotal;
    h.featuredStarClaimedLevel = sim.state.featuredStarClaimedLevel;
    h.lastDailyResetKey = sim.state.lastDailyResetKey;
    h.storyQuestIndex = sim.state.storyQuestIndex;
    h.storyClaimedIds = sim.state.storyClaimedIds;
    h.storyQuestProgress = sim.state.storyQuestProgress;
    h.owlQuests = sim.state.owlQuests;
    h.dailyQuests = sim.state.dailyQuests;
    h.gardenQuests = sim.state.gardenQuests;
    h.gardenQuestSeed = sim.state.gardenQuestSeed;
    h.gardenQuestsCompleted = sim.state.gardenQuestsCompleted;
    h.gardenQuestDaily = sim.state.gardenQuestDaily;
    h.farmBarn = sim.state.farmBarn;
    h.languageQuiz = sim.state.languageQuiz;
    h.tutorial = sim.state.tutorial;
    h.harvestFeast = sim.state.harvestFeast;
    h.cropMastery = sim.state.cropMastery;
    h.herbalCompost = sim.state.herbalCompost;
    h.marketFair = sim.state.marketFair;
    h.morningDewPhials = sim.state.morningDewPhials;
    h.examWinStreak = sim.state.examWinStreak;
    h.a11ySettings = sim.state.a11ySettings;
    h.retention = sim.state.retention;
    h.neighborSocial = sim.state.neighborSocial;
    h.match3 = sim.state.match3;
    h.puzzleArcade = sim.state.puzzleArcade;
    h.minigameLeaderboard = sim.state.minigameLeaderboard;
    h.minigamePlays = sim.state.minigamePlays;
    h.lastPlayedMinigame = sim.state.lastPlayedMinigame;
    h.supply = sim.state.supply;
    h.suitcase = sim.state.suitcase;
    h.roadsideStand = sim.state.roadsideStand;
    h.seasonalFestivalState = sim.state.seasonalFestivalState;
    h.almanacState = sim.state.almanacState;
    h.yuleEvent = sim.state.yuleEvent;
    h.quizRewardDaily = sim.state.quizRewardDaily;
    h.farmScore = sim.state.farmScore;
    h.weeklyDerby = sim.state.weeklyDerby;
    h.bonusArcade = sim.state.bonusArcade;
    h.countyFair = sim.state.countyFair;
    h.multitaskBoard = sim.state.multitaskBoard;
    h.starAlchemyDaily = sim.state.starAlchemyDaily;
    h.dailyProphetNewspaper = sim.state.dailyProphetNewspaper;
    h.farmVisitors = sim.state.farmVisitors;
    h.workshopMastery = sim.state.workshopMastery;
    h.plotSoilState = sim.state.plotSoilState;
    h.hayDayHarvestDropMeter = sim.state.hayDayHarvestDropMeter;
    h.hayDayHarvestDropsTotal = sim.state.hayDayHarvestDropsTotal;
    h.dailyProphetEdition = sim.state.dailyProphetEdition;
    h.hogwartsExpress = sim.state.hogwartsExpress;
    h.dobbyHelper = sim.state.dobbyHelper;
    h.riverFishing = sim.state.riverFishing;
    h.growGarden = sim.state.growGarden;
    h.harvestMoon = sim.state.harvestMoon;
    h.quizStreakShields = sim.state.quizStreakShields;
    h.owlRerollDaily = sim.state.owlRerollDaily;
    h.collectedCards = sim.state.collectedCards;
    h.activeMinigameResume = sim.state.activeMinigameResume;
    h.hpvnInboxSeq = sim.state.hpvnInboxSeq;
    h.sandboxTainted = Boolean(h.sandboxTainted || sim.state.sandboxTainted);
    h.ribbonPaidItems = sim.state.ribbonPaidItems;
    h.finishXpItemIds = sim.state.finishXpItemIds;
    h.stashedDecorInventory = sim.state.stashedDecorInventory;
    h.stashedDecorStars = sim.state.stashedDecorStars;
    h.stashedDecorPaidSickle = sim.state.stashedDecorPaidSickle;
    h.layoutPresets = sim.state.layoutPresets;
    h.finance = sim.state.finance;
    h.stats = sim.state.stats;
    h.settings = {
      ...sim.state.settings,
      weatherOverride: h.settings.weatherOverride,
      timeOverride: h.settings.timeOverride,
    };
    h.lastSavedAt = sim.state.lastSavedAt;
    h.unknownBuildings = sim.state.unknownBuildings ?? h.unknownBuildings;
}

export function lifecycleSaveToStorage(sim: ParkSimulation, touchTimestamp = true): void {
    if (sim.isHeadmasterPreview) return;
    // Build Mode: gộp N lần saveToStorage trong 1 stroke kéo brush xuống đúng
    // 1 lần commit ở buildTxnCommitStroke để tránh GC stutter khi kéo dài.
    if (sim.suppressPerActionSave) return;
    try {
      const now = Date.now();
      if (touchTimestamp || !sim.state.lastSavedAt) {
        sim.state.lastSavedAt = now;
      }
      if (sim.state.sandboxMode) {
        sim.state.sandboxTainted = true;
      }
      lifecycleSyncPlayerPrimitivesToHomeState(sim);
      const baseState = sim.homeStateWhileVisiting ?? sim.state;
      if (baseState.sandboxMode) {
        baseState.sandboxTainted = true;
      }
      const preparedState = prepareGameStateForPersistence(baseState);
      const persistedState: GameState = {
        ...preparedState,
        lastSavedAt: baseState.lastSavedAt || now,
        settings: {
          ...preparedState.settings, // HPVN: showGrid and toonEnabled are kept
          cutawayMode: false,
        },
      };
      const prevBase = sim.economyBaseline ?? captureEconomyBaseline(persistedState, now);
      const verdict = verifyFarmEconomyDelta(
        prevBase,
        persistedState,
        Math.max(0, now - prevBase.capturedAt),
        {
          allowInboxSickles: sim.pendingInboxSickles,
          allowInboxSand: sim.pendingInboxSand,
          allowDemolishRefundSickles: sim.pendingDemolishRefundSickles,
        }
      );
      sim.pendingInboxSickles = 0;
      sim.pendingInboxSand = 0;
      sim.pendingDemolishRefundSickles = 0;
      const prevInteg = persistedState.economyIntegrity;
      const nextInteg = {
        seal: verdict.seal,
        verifiedAt: now,
        anomalyCount: (prevInteg?.anomalyCount ?? 0) + (verdict.ok ? 0 : 1),
        ...(verdict.ok
          ? prevInteg?.lastFlags
            ? { lastFlags: prevInteg.lastFlags }
            : {}
          : { lastFlags: verdict.flags.slice(0, 4) }),
      };
      persistedState.economyIntegrity = nextInteg;
      baseState.economyIntegrity = nextInteg;
      sim.economyBaseline = captureEconomyBaseline(persistedState, now);
      farmStore.write(JSON.stringify(persistedState));
    } catch {
      // Ignore quota errors
    }
}

export function lifecycleExportSaveJson(sim: ParkSimulation): string {
    sim.state.lastSavedAt = Date.now();
    lifecycleSyncPlayerPrimitivesToHomeState(sim);
    const baseState = prepareGameStateForPersistence(sim.homeStateWhileVisiting ?? sim.state);
    return JSON.stringify(baseState, null, 2);
}

export function lifecycleImportSaveJson(sim: ParkSimulation, jsonStr: string): boolean {
    try {
      const parsed = JSON.parse(jsonStr) as GameState;
      if (!parsed || typeof parsed.level !== 'number' || !Array.isArray(parsed.buildings)) {
        return false;
      }
      sim.isHeadmasterPreview = false;
      sim.activeVisitNeighborId = null;
      sim.activeHonorTourId = null;
      sim.homeStateWhileVisiting = null;
      sim.backupMainStateJson = null;
      sim.state = migrateLoadedState(parsed);
      sim.economyBaseline = captureEconomyBaseline(sim.state);
      sim.audio.enabled = sim.state.settings.soundEnabled;
      sim.audio.bgmEnabled = sim.state.settings.bgmEnabled;
      sim.rebuildGrid();
      sim.syncStaffEntities();
      sim.syncValleyVillagers();
      sim.escapedCreatures = [];
      sim.rideQueues.clear();
      lifecycleSaveToStorage(sim);
      sim.onUiChange?.();
      return true;
    } catch {
      return false;
    }
}

export function lifecycleResetNewGame(sim: ParkSimulation): void {
    sim.isHeadmasterPreview = false;
    sim.activeVisitNeighborId = null;
    sim.activeHonorTourId = null;
    sim.homeStateWhileVisiting = null;
    sim.backupMainStateJson = null;
    sim.state = createInitialGameState();
    sim.economyBaseline = captureEconomyBaseline(sim.state);
    sim.rebuildGrid();
    sim.escapedCreatures = [];
    sim.rideQueues.clear();
    sim.syncStaffEntities();
    sim.syncValleyVillagers();
    lifecycleSaveToStorage(sim);
    sim.onUiChange?.();
}

export function lifecycleToggleHeadmasterPreview(sim: ParkSimulation, targetLevel = 100): void {
    const safeTargetLevel = Math.max(1, Math.min(MAX_LEVEL, Math.floor(Number.isFinite(targetLevel) ? targetLevel : 100)));
    if (!sim.isHeadmasterPreview && !isSandboxRuntimeAllowed() && !import.meta.env.VITEST) {
      return;
    }
    if (sim.isVisitingNeighbor) {
      sim.exitNeighborVisit(true);
    }
    if (!sim.isHeadmasterPreview) {
      const prevSettings = { ...sim.state.settings };
      sim.backupMainStateJson = JSON.stringify(sim.state);
      sim.state = createInitialGameState();
      sim.state.settings = prevSettings;
      sim.isHeadmasterPreview = true;
      sim.state.level = safeTargetLevel;
      sim.state.galleons = 999999;
      sim.state.timeSand = 99;
      sim.state.sandboxMode = true;
      sim.state.sandboxTainted = true;
      sim.state.unlockedZones = ZONES.filter((z) => z.unlockLevel <= safeTargetLevel).map((z) => z.id);
      sim.state.collectedCards = {};
      sim.state.finance = {
        harvestRevenue: 48200,
        ticketRevenue: 19450,
        shopRevenue: 14680,
        gateRevenue: 5120,
        constructionSpent: 31500,
        staffWagesPaid: 2480,
      };
      sim.state.storyClaimedIds = STORY_QUESTS.map((q) => q.id);
      sim.state.storyQuestIndex = STORY_QUESTS.length;
      sim.state.owlQuests = [
        createOwlOrderQuest(safeTargetLevel, 0),
        createOwlOrderQuest(safeTargetLevel, 2),
        createOwlOrderQuest(safeTargetLevel, 4),
      ];
      sim.state.dailyQuests = createDailyQuests(safeTargetLevel, sim.state.lastDailyResetKey);
      sim.state.levelUpTrialCompletedLevel = safeTargetLevel;
      sim.state.puzzleLevelWinsProgress = 0;
      sim.state.farmChestXp = 0;
      sim.state.featuredStarClaimedLevel = safeTargetLevel;
      sim.state.phoenixTalismans = MAX_PHOENIX_TALISMANS;
      sim.state.quizTalismanProgress = 0;
      sim.state.puzzleArcade = {
        arcadeDisciplineRev: 2,
        activeMode: 'chess',
        sudokuStage: MAX_MINIGAME_STAGE,
        caroStage: MAX_MINIGAME_STAGE,
        chessStage: MAX_MINIGAME_STAGE,
        jigsawStage: MAX_MINIGAME_STAGE,
        blockStage: MAX_MINIGAME_STAGE,
        tileStage: 10,
        sudokuCleared: MAX_MINIGAME_STAGE,
        caroCleared: MAX_MINIGAME_STAGE,
        chessCleared: MAX_MINIGAME_STAGE,
        blockCleared: MAX_MINIGAME_STAGE,
        jigsawCleared: MAX_MINIGAME_STAGE,
        featuredWinsCount: MAX_MINIGAME_STAGE,
        restoredPaintings: JIGSAW_PAINTINGS.map((p) => p.id),
        totalPuzzlesSolved: TOTAL_MINIGAME_STAGES,
      };
      sim.state.buildings = [];
      sim.rideQueues.clear();
      sim.rebuildGrid();

      const showcaseList: Array<{
        id: string;
        gx: number;
        gy: number;
        stars: number;
        gold: number;
        crop?: FarmCropId;
        animal?: PastureAnimalId;
      }> = [
        { id: 'burrow_house_canon', gx: 10, gy: 26, stars: 5, gold: 320 },
        { id: 'burrow_self_knitting_loom', gx: 14, gy: 26, stars: 5, gold: 180 },
        { id: 'arthur_ford_shed', gx: 9, gy: 20, stars: 5, gold: 240 },
        { id: 'burrow_cider_apiary', gx: 10, gy: 15, stars: 5, gold: 260 },
        { id: 'burrow_apple_orchard', gx: 14, gy: 15, stars: 5, gold: 150 },
        { id: 'molly_apple_bakery', gx: 15, gy: 20, stars: 5, gold: 220 },
        // Đồng Cỏ Chăn Thả 4×4 ghép liền rào (Bò Sữa, Cừu Lông Xù, Đàn Gà, Quái Lùng Nhùng)
        { id: 'burrow_animal_pasture', gx: 19, gy: 20, stars: 5, gold: 46, animal: 'daisy_cow' },
        { id: 'burrow_animal_pasture', gx: 21, gy: 20, stars: 5, gold: 34, animal: 'ottery_sheep' },
        { id: 'burrow_animal_pasture', gx: 19, gy: 22, stars: 5, gold: 26, animal: 'burrow_hen' },
        { id: 'burrow_animal_pasture', gx: 21, gy: 22, stars: 5, gold: 62, animal: 'golden_puffskein' },
        // Ô Vườn Hoa Cảnh Hang Sóc 4×2 & Vườn Bí Ngô 4×2 ghép liền rào
        { id: 'burrow_flower_garden', gx: 25, gy: 20, stars: 5, gold: 52 },
        { id: 'burrow_flower_garden', gx: 27, gy: 20, stars: 5, gold: 0 },
        { id: 'burrow_pumpkin_gnomes', gx: 25, gy: 22, stars: 5, gold: 160 },
        { id: 'burrow_pumpkin_gnomes', gx: 27, gy: 22, stars: 5, gold: 0 },
        { id: 'burrow_owl_post', gx: 20, gy: 14, stars: 5, gold: 210 },
        { id: 'hogsmeade_stone_bridge', gx: 26, gy: 13, stars: 5, gold: 180 },
        { id: 'burrow_honeydukes_canon', gx: 29, gy: 7, stars: 5, gold: 0 },
        { id: 'burrow_broomsticks_canon', gx: 35, gy: 7, stars: 5, gold: 340 },
        { id: 'hogsmeade_harvest_fountain', gx: 41, gy: 7, stars: 5, gold: 860 },
        { id: 'burrow_greenhouse_canon', gx: 38, gy: 16, stars: 5, gold: 420 },
        { id: 'burrow_reed_pond_mill', gx: 31, gy: 26, stars: 5, gold: 210 },
        { id: 'burrow_puffskein_pasture', gx: 35, gy: 26, stars: 5, gold: 280 },
        { id: 'burrow_windmill_canon', gx: 7, gy: 14, stars: 5, gold: 480 },
        { id: 'burrow_feast_marquee', gx: 15, gy: 8, stars: 5, gold: 620 },
        // Cánh đồng Thửa Đất Canh Tác ghép rào liền mạch (Hoa Cảnh + Nông Sản)
        { id: 'farmland_plot', gx: 16, gy: 32, stars: 5, gold: 48, crop: 'english_rose' },
        { id: 'farmland_plot', gx: 18, gy: 32, stars: 5, gold: 52, crop: 'rainbow_tulip' },
        { id: 'farmland_plot', gx: 20, gy: 32, stars: 5, gold: 54, crop: 'meadow_daisy' },
        { id: 'farmland_plot', gx: 22, gy: 32, stars: 5, gold: 56, crop: 'blush_peony' },
        { id: 'farmland_plot', gx: 24, gy: 32, stars: 5, gold: 56, crop: 'forest_bluebell' },
        { id: 'farmland_plot', gx: 16, gy: 34, stars: 5, gold: 62, crop: 'moonlight_flower' },
        { id: 'farmland_plot', gx: 18, gy: 34, stars: 5, gold: 68, crop: 'phoenix_fireflower' },
        { id: 'farmland_plot', gx: 20, gy: 34, stars: 5, gold: 74, crop: 'hedge_sunflower' },
        { id: 'farmland_plot', gx: 22, gy: 34, stars: 5, gold: 82, crop: 'garden_pumpkin' },
        { id: 'farmland_plot', gx: 24, gy: 34, stars: 5, gold: 56, crop: 'ruby_strawberry' },
        { id: 'hagrid_pumpkin_hut', gx: 44, gy: 16, stars: 5, gold: 780 },
        { id: 'hippogriff_glade', gx: 42, gy: 26, stars: 5, gold: 1120 },
        { id: 'unicorn_glade', gx: 42, gy: 32, stars: 5, gold: 1960 },
        { id: 'black_lake_boats', gx: 58, gy: 47, stars: 5, gold: 1450 },
        // 6 Công trình Ao Hồ – Biển Cornish & Harvest Moon (luôn hiện trong preview)
        { id: 'hp_shipping_bin_stall', gx: 12, gy: 22, stars: 5, gold: 240 },
        { id: 'hp_mineral_mine_entrance', gx: 7, gy: 13, stars: 5, gold: 480 },
        { id: 'hp_lotus_koi_pavilion', gx: 79, gy: 30, stars: 5, gold: 960 },
        { id: 'hp_seaside_harbor_pier', gx: 38, gy: 75, stars: 5, gold: 1580 },
        { id: 'hp_beach_tiki_smoothie_bar', gx: 26, gy: 73, stars: 5, gold: 1820 },
        { id: 'hp_cornish_lighthouse', gx: 67, gy: 73, stars: 5, gold: 2600 },
        ...(safeTargetLevel >= 150
          ? [
              { id: 'hp_ollivanders_wand_shop', gx: 29, gy: 14, stars: 5, gold: 1400 },
              { id: 'hp_weasleys_wizard_wheezes', gx: 33, gy: 14, stars: 5, gold: 1650 },
              { id: 'hp_hogwarts_express_station', gx: 29, gy: 20, stars: 5, gold: 1950 },
              { id: 'hp_gringotts_vault_hall', gx: 34, gy: 20, stars: 5, gold: 2400 },
              { id: 'hp_potions_apothecary_tower', gx: 29, gy: 26, stars: 5, gold: 2900 },
              { id: 'hp_quidditch_pitch_pavilion', gx: 29, gy: 32, stars: 5, gold: 3400 },
              { id: 'hp_astronomy_observatory_tower', gx: 35, gy: 32, stars: 5, gold: 4200 },
              { id: 'hp_hogwarts_grand_castle', gx: 46, gy: 7, stars: 5, gold: 7777 },
            ]
          : []),
      ];

      sim.state.farmBarn = {
        ...createInitialFarmBarnState(),
        capacity: 240,
        ordersDelivered: 42,
        crops: Object.fromEntries(
          (Object.keys(FARM_CROPS) as FarmCropId[]).map((cid) => [cid, 8])
        ) as Record<FarmCropId, number>,
      };

      sim.state.supply = {
        ...createInitialSupplyState(safeTargetLevel),
        ingredients: {
          mandrake_leaf: 18,
          sweet_pumpkin: 16,
          starlight_dust: 14,
          magic_cacao: 15,
        },
        goods: {
          aged_butterbeer: 4,
          felix_potion: 3,
          golden_choc_box: 3,
          dragon_firework: 5,
        },
      };

      const showcasePetMeta: Record<string, { name: string; morph: CreatureMorphVariant; bond: number }> = {
        niffler_den: { name: 'Bụng Bự Vàng', morph: 'radiant', bond: 9 },
        hippogriff_glade: { name: 'Buckbeak Kiêu Hãnh', morph: 'mystic', bond: 8 },
        thestral_grove: { name: 'Bóng Đêm Tinh Tú', morph: 'mystic', bond: 7 },
        unicorn_glade: { name: 'Ánh Trăng Bạc', morph: 'radiant', bond: 10 },
        dragon_lair: { name: 'Norbert Lửa Thiêng', morph: 'radiant', bond: 9 },
        phoenix_perch: { name: 'Fawkes Tái Sinh', morph: 'radiant', bond: 10 },
        hagrid_bowtruckle: { name: 'Pickett Nhỏ Xíu', morph: 'normal', bond: 6 },
      };

      const findNearbyOpenSpot = (
        it: NonNullable<ReturnType<typeof getCatalogItem>>,
        gx0: number,
        gy0: number
      ): { gx: number; gy: number } | null => {
        if (sim.canPlaceItem(it, gx0, gy0, 0).ok) return { gx: gx0, gy: gy0 };
        for (let r = 1; r <= 12; r++) {
          for (let dy = -r; dy <= r; dy++) {
            for (let dx = -r; dx <= r; dx++) {
              if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
              const nx = gx0 + dx;
              const ny = gy0 + dy;
              if (sim.canPlaceItem(it, nx, ny, 0).ok) return { gx: nx, gy: ny };
            }
          }
        }
        return null;
      };

      const now = Date.now();
      for (const s of showcaseList) {
        const it = getCatalogItem(s.id);
        if (!it) continue;
        const spot = s.id.startsWith('hp_')
          ? findNearbyOpenSpot(it, s.gx, s.gy)
          : sim.canPlaceItem(it, s.gx, s.gy, 0).ok
            ? { gx: s.gx, gy: s.gy }
            : null;
        if (spot) {
          const petMeta = showcasePetMeta[s.id];
          const plotCrop = it.isFarmlandPlot ? (s.crop ?? 'ottery_wheat') : undefined;
          const pastureAnimal = it.isAnimalPasturePlot ? (s.animal ?? 'daisy_cow') : undefined;
          sim.state.buildings.push({
            uid: `preview_${s.id}_${spot.gx}_${spot.gy}`,
            itemId: s.id,
            gx: spot.gx,
            gy: spot.gy,
            rotation: 0,
            stars: s.stars,
            placedAt: now,
            constructEndsAt: now,
            lastTickAt: now,
            storedSickle: s.gold,
            storedXp: Math.round(s.gold * 0.35),
            readyBubbles: s.gold > 0 ? 1 : 0,
            durability: 100,
            visitorsServed: 45,
            cropId: plotCrop,
            cropPlantedAt: plotCrop ? now - 180_000 : undefined,
            cropReadyAt: plotCrop ? now - 5_000 : undefined,
            pastureAnimalId: pastureAnimal,
            pastureStockedAt: pastureAnimal ? now - 120_000 : undefined,
            pastureReadyAt: pastureAnimal ? now - 5_000 : undefined,
            creatureStage: it.isCreatureHabitat ? 'legendary' : undefined,
            creatureHunger: it.isCreatureHabitat ? 96 : undefined,
            creatureHappiness: it.isCreatureHabitat ? 98 : undefined,
            hasBabyOffspring: it.isCreatureHabitat ? true : undefined,
            creatureNickname: it.isCreatureHabitat ? petMeta?.name : undefined,
            creatureMorph: it.isCreatureHabitat ? (petMeta?.morph ?? 'normal') : undefined,
            creatureBondLevel: it.isCreatureHabitat ? (petMeta?.bond ?? 5) : undefined,
            creatureBondXp: it.isCreatureHabitat ? 25 : undefined,
          });
          sim.rebuildGrid();
        }
      }

      // Lay connected AAA Golden Cobblestone Homestead Avenues across unoccupied grass tiles in Headmaster Lv.100 Preview!
      const layPreviewCobble = (gx: number, gy: number) => {
        const cell = sim.grid[gy]?.[gx];
        if (!cell || cell.buildingUid || cell.terrain === 'water' || cell.terrain === 'sea') return;
        const k = `${gx},${gy}`;
        sim.state.tileOverrides[k] = { ...(sim.state.tileOverrides[k] ?? {}), path: 'cobble' };
      };
      for (const gx of [1, 2, 6, 7, 8]) layPreviewCobble(gx, 22);
      for (let gx = 8; gx <= 29; gx++) layPreviewCobble(gx, 19);
      for (let gx = 6; gx <= 29; gx++) {
        layPreviewCobble(gx, 24);
        layPreviewCobble(gx, 25);
      }
      for (let gy = 14; gy <= 31; gy++) {
        layPreviewCobble(13, gy);
        layPreviewCobble(18, gy);
      }
      for (let gy = 13; gy <= 25; gy++) layPreviewCobble(29, gy);
      for (let gx = 15; gx <= 26; gx++) layPreviewCobble(gx, 31);
      for (let gx = 29; gx <= 44; gx++) layPreviewCobble(gx, 11);

      sim.state.suitcase = {
        discoveredMorphs: CREATURE_SPECIES_PROFILES.flatMap((sp) => [
          `${sp.habitatItemId}:normal`,
          `${sp.habitatItemId}:mystic`,
        ]),
        activeIncubation: null,
        activeExpedition: null,
        totalGrooms: 28,
        totalExpeditions: 14,
        totalMorphsHatched: 9,
      };

      sim.state.match3 = {
        stars: 999,
        totalStarsEarned: 8154,
        currentLevel: MAX_MATCH3_STAGE,
        maxClearedLevel: MAX_MATCH3_STAGE,
        winStreak: 5,
        hearts: MAX_MATCH3_HEARTS,
        nextHeartAt: 0,
        boosters: {
          reparo_hammer: 9,
          row_col_cannon: 9,
          alohomora_shuffle: 9,
        },
        levelsWon: MAX_MATCH3_STAGE,
      };

      sim.rebuildGrid();
      sim.syncStaffEntities();
      sim.syncValleyVillagers();
      sim.economyBaseline = captureEconomyBaseline(sim.state);

      sim.onToast?.(
        `🌾 Đã bật Chế độ Xem Thử Đại Điền Trang Hang Sóc & Thung Lũng Hogsmeade (Cấp ${safeTargetLevel.toLocaleString('vi-VN')})!`,
        '🌻'
      );
    } else if (sim.backupMainStateJson) {
      sim.state = migrateLoadedState(JSON.parse(sim.backupMainStateJson) as GameState);
      sim.isHeadmasterPreview = false;
      sim.backupMainStateJson = null;
      sim.escapedCreatures = [];
      sim.fireworks = [];
      sim.rideQueues.clear();
      sim.rebuildGrid();
      sim.syncStaffEntities();
      sim.syncValleyVillagers();
      sim.economyBaseline = captureEconomyBaseline(sim.state);
      sim.onToast?.('Đã quay về Trang Trại Hang Sóc của bạn!', '🦉');
    }
    sim.onUiChange?.();
}

export function lifecycleGetRealTimePeriod(sim: ParkSimulation, now = new Date()): 'dawn' | 'day' | 'dusk' | 'night' {
    if (sim.state.settings.timeOverride !== 'realtime') {
      return sim.state.settings.timeOverride;
    }
    const h = now.getHours();
    if (h >= 5 && h < 8) return 'dawn';
    if (h >= 8 && h < 17) return 'day';
    if (h >= 17 && h < 19) return 'dusk';
    return 'night';
}

export function lifecycleGetActiveFestival(sim: ParkSimulation, now = new Date()): FestivalType {
    if (sim.state.settings.activeFestival !== 'auto') {
      return sim.state.settings.activeFestival;
    }
    const m = now.getMonth();
    const d = now.getDate();
    if ((m === 0 && d >= 22) || (m === 1 && d <= 18)) return 'lunar_tet';
    if (m === 8 && d >= 12 && d <= 28) return 'mid_autumn';
    if (m === 9 || (m === 10 && d <= 5)) return 'halloween';
    if ((m === 10 && d >= 15) || m === 11 || (m === 0 && d <= 5)) {
      if ((sim.state.settings.yuleThemeMode ?? 'auto') !== 'off') return 'christmas';
    }
    const dayOfWeek = now.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) return 'quidditch_cup';
    return 'none';
}

export function lifecycleIsYuleVisualThemeActive(sim: ParkSimulation, now = new Date()): boolean {
    const mode = sim.state.settings.yuleThemeMode ?? 'auto';
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    return lifecycleGetActiveFestival(sim, now) === 'christmas';
}

/**
 * Chủ đề Mùa Đông Giáng Sinh của Bản Đồ Chính:
 * Bật mặc định (`yuleThemeMode === 'auto' | 'on'`) để chào đón mùa lễ hội Giáng Sinh trên toàn thung lũng,
 * và tắt ngay lập tức khi người chơi chọn `🌿 Tắt` (`yuleThemeMode === 'off'`) hoặc ép lễ hội khác.
 */
export function lifecycleIsWinterMainMapActive(sim: ParkSimulation): boolean {
    const mode = sim.state.settings.yuleThemeMode ?? 'auto';
    if (mode === 'off') return false;
    if (mode === 'on') return true;
    const festOverride = sim.state.settings.activeFestival;
    if (
      festOverride === 'halloween' ||
      festOverride === 'quidditch_cup' ||
      festOverride === 'lunar_tet' ||
      festOverride === 'mid_autumn' ||
      festOverride === 'none'
    ) {
      return false;
    }
    return true;
}

export function lifecycleResolveWeatherSlotKind(sim: ParkSimulation, slotIdx: number, dateAtSlot: Date): WeatherKind {
    // MurmurHash3 32-bit finalizer for deterministic cozy weather forecast
    let h = Math.imul(slotIdx ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35) >>> 0;
    h ^= h >>> 16;
    const roll = (h >>> 0) % 100;

    const yuleOff = sim.state.settings.yuleThemeMode === 'off';
    const period = lifecycleGetRealTimePeriod(sim, dateAtSlot);
    const fest = lifecycleGetActiveFestival(sim, dateAtSlot);
    if (!yuleOff && (fest === 'christmas' || lifecycleIsWinterMainMapActive(sim))) {
      if (roll < 64) return 'snow';
      if (roll < 88) return 'sunny';
      return 'cloudy';
    }
    if (period === 'dawn' && roll < 32) {
      return 'fog';
    }
    if (roll < 38) return 'sunny';
    if (roll < 60) return 'cloudy';
    if (roll < 77) return 'rain';
    if (roll < 88) return 'snow';
    if (roll < 95) return 'fog';
    return 'storm';
}

export function lifecycleDescribeWeatherSlot(sim: ParkSimulation, 
    kind: WeatherKind,
    startsInSec: number,
    isRainbow = false
  ): WeatherForecastSlot {
    if (isRainbow && (kind === 'sunny' || kind === 'cloudy')) {
      return {
        kind,
        icon: '🌈',
        labelVi: 'Cầu Vồng Sau Mưa',
        buffVi: 'Thu hoạch ruộng +15% Sickle & dễ rơi thêm Bình Sương Mai!',
        startsInSec,
        isRainbow: true,
      };
    }
    switch (kind) {
      case 'rain':
        return {
          kind,
          icon: '🌧️',
          labelVi: 'Mưa Phép Thuật',
          buffVi: 'Tự động tưới mát luống cây đang mọc (−30% thời gian chờ)',
          startsInSec,
        };
      case 'storm':
        return {
          kind,
          icon: '⛈️',
          labelVi: 'Giông Sấm Kỳ Bí',
          buffVi: 'Tiếp năng lượng cho Xưởng & Vạc Phép chạy nhanh hơn 15%',
          startsInSec,
        };
      case 'snow':
        return {
          kind,
          icon: '❄️',
          labelVi: 'Tuyết Rơi Hogsmeade',
          buffVi: 'Cây vụ đông & rau củ mùa lạnh thu hoạch +1 sản lượng',
          startsInSec,
        };
      case 'fog':
        return {
          kind,
          icon: '🌫️',
          labelVi: 'Sương Sớm Hồ Đen',
          buffVi: 'Nấm phát sáng, thảo dược & hoa đêm thu hoạch +1 sản lượng',
          startsInSec,
        };
      case 'cloudy':
        return {
          kind,
          icon: '⛅',
          labelVi: 'Mây Bồng Bềnh',
          buffVi: 'Tiết trời dịu mát • Chăn thả đồng cỏ +10% XP',
          startsInSec,
        };
      default:
        return {
          kind: 'sunny',
          icon: '☀️',
          labelVi: 'Nắng Ấm Đẹp Trời',
          buffVi: 'Nắng ấm giúp Đồng cỏ & Vườn cây ăn quả +10% Sickle',
          startsInSec,
        };
    }
}

export function lifecycleGetCurrentWeather(sim: ParkSimulation, nowMs = Date.now()): WeatherForecastSlot {
    const ov = sim.state.settings.weatherOverride;
    if (ov && ov !== 'auto') {
      const mapped: WeatherKind =
        ov === 'clear' || ov === 'fireflies'
          ? 'sunny'
          : ov === 'cloudy' || ov === 'rain' || ov === 'storm' || ov === 'snow' || ov === 'fog'
            ? ov
            : 'sunny';
      return lifecycleDescribeWeatherSlot(sim, mapped, 0, false);
    }
    if (sim.state.level <= 2 && sim.state.buildings.length <= 4) {
      return lifecycleDescribeWeatherSlot(
        sim,
        lifecycleIsWinterMainMapActive(sim) ? 'snow' : 'sunny',
        0,
        false
      );
    }
    const slotLenMs = 120_000;
    const slotIdx = Math.floor(nowMs / slotLenMs);
    const curKind = lifecycleResolveWeatherSlotKind(sim, slotIdx, new Date(nowMs));
    const prevKind = lifecycleResolveWeatherSlotKind(sim, slotIdx - 1, new Date(nowMs - slotLenMs));
    const isRainbow =
      (curKind === 'sunny' || curKind === 'cloudy') && (prevKind === 'rain' || prevKind === 'storm');
    return lifecycleDescribeWeatherSlot(sim, curKind, 0, isRainbow);
}

export function lifecycleGetWeatherForecast(sim: ParkSimulation, count = 4, nowMs = Date.now()): WeatherForecastSlot[] {
    const slotLenMs = 120_000;
    const baseSlot = Math.floor(nowMs / slotLenMs);
    const list: WeatherForecastSlot[] = [lifecycleGetCurrentWeather(sim, nowMs)];
    if (sim.state.settings.weatherOverride !== 'auto') {
      return list;
    }
    let prevKind = list[0].kind;
    for (let i = 1; i < count; i++) {
      const startMs = (baseSlot + i) * slotLenMs;
      const startsInSec = Math.max(1, Math.ceil((startMs - nowMs) / 1000));
      const kind = lifecycleResolveWeatherSlotKind(sim, baseSlot + i, new Date(startMs));
      const isRainbow =
        (kind === 'sunny' || kind === 'cloudy') && (prevKind === 'rain' || prevKind === 'storm');
      list.push(lifecycleDescribeWeatherSlot(sim, kind, startsInSec, isRainbow));
      prevKind = kind;
    }
    return list;
}

export function lifecycleCheckDailyReset(sim: ParkSimulation, now?: Date): void {
    const key = getLocalDateKey(now);
    let changed = false;
    if (sim.state.lastDailyResetKey !== key) {
      sim.state.lastDailyResetKey = key;
      sim.state.dailyQuests = createDailyQuests(sim.state.level, key);
      sim.onToast?.('Nhật Báo Tiên Tri vừa giao Nhiệm Vụ Hàng Ngày mới!', '📰');
      changed = true;
    }
    const social = sim.ensureNeighborSocial();
    if (syncNeighborSocialDailyReset(social, now?.getTime())) {
      sim.onToast?.('🦉 Qua 00:00 ngày mới — lượt Giải Cứu Màn Khó & Quà Thăm Vườn đã làm mới!', '🍀');
      changed = true;
    }
    if (changed) {
      sim.onUiChange?.();
    }
}

export function lifecycleProcessOfflineProgress(sim: ParkSimulation): OfflineReport | null {
    const now = Date.now();
    lifecycleCheckDailyReset(sim);
    const awayMs = now - (sim.state.lastSavedAt || now);
    const awaySec = Math.floor(awayMs / 1000);
    if (awaySec < 45) {
      sim.tickProductionToTimestamp(now, false);
      return null;
    }

    let buildingsFinished = 0;
    for (const b of sim.state.buildings) {
      if (b.constructEndsAt > sim.state.lastSavedAt && b.constructEndsAt <= now) {
        buildingsFinished++;
      }
    }

    sim.tickProductionToTimestamp(now, true);

    const elfCount =
      sim.state.staffHired.house_elf +
      sim.state.buildings.filter((b) => b.itemId === 'owlery_elf_hut' && b.constructEndsAt <= now).length;

    let autoSickle = 0;
    let autoXp = 0;
    let collectedCount = 0;

    if (elfCount > 0 || awaySec >= 180) {
      const ratio = elfCount > 0 ? Math.min(1, 0.55 + elfCount * 0.2) : 0.35;
      for (const b of sim.state.buildings) {
        const bItem = getCatalogItem(b.itemId);
        // Không gom tự động từ ruộng chín, đồng cỏ thú hay xưởng giữ readyFarmGoods
        // vì chúng không bị xóa mùa vụ khi offline (tránh lỗi F5 nhân bản Sickle/XP vô hạn).
        if (
          bItem?.isFarmlandPlot ||
          bItem?.isAnimalPasturePlot ||
          (b.readyFarmGoods && b.readyFarmGoods.length > 0)
        ) {
          continue;
        }
        if (b.storedSickle > 0) {
          const takeG = Math.floor(b.storedSickle * ratio);
          const takeX = Math.floor(b.storedXp * ratio);
          if (takeG > 0) {
            b.storedSickle -= takeG;
            b.storedXp -= takeX;
            b.readyBubbles = Math.max(b.storedSickle > 0 ? 1 : 0, Math.floor(b.readyBubbles * (1 - ratio)));
            autoSickle += takeG;
            autoXp += takeX;
            collectedCount++;
          }
        }
      }
      if (autoSickle > 0 || autoXp > 0) {
        sim.state.galleons += autoSickle;
        sim.state.finance.harvestRevenue += autoSickle;
        sim.addXp(autoXp);
        sim.recordQuestProgress('harvest_galleons', undefined, autoSickle);
      }
    }

    lifecycleSaveToStorage(sim);
    if (autoSickle === 0 && buildingsFinished === 0 && awaySec < 120) {
      return null;
    }

    return {
      awaySeconds: awaySec,
      galleonsEarned: autoSickle,
      xpEarned: autoXp,
      buildingsFinished,
      houseElfAutoCollected: collectedCount,
    };
}
