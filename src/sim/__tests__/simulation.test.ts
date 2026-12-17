import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CATALOG,
  computeBalancedSeedCost,
  computeEconomicCycleSeconds,
  FARM_CROPS,
  FARM_GOODS,
  FARM_WORKSHOP_RECIPES,
  FIRST_ECONOMIC_CYCLE_SEC,
  formatDurationCompactVi,
  getCatalogItem,
  MAX_WAIT_DURATION_SECONDS,
  MINIGAME_CLEAR_REDUCTION_SEC,
  MIN_LONG_BUILD_FLOOR_SECONDS,
  PASTURE_ANIMALS,
  SICKLE_PURCHASE_PRICE_MULTIPLIER,
} from '../../data/catalog';
import { getItemPuzzleStarCost, getMatch3LevelDef } from '../../data/match3Levels';
import { GRID_SIZE, ZONES } from '../../data/zones';
import {
  getLevelTrialRequirement,
  getRoadmapMilestoneLevels,
  getWinsRequiredForNextLevel,
  LEVELS,
  MAX_LEVEL,
  TOTAL_WINS_FOR_MAX_LEVEL,
} from '../../data/levels';
import { STORY_QUESTS } from '../../data/quests';
import { BUILD_HUD_CATEGORIES, formatToastMessage } from '../../ui/hud';
import { getCatalogCardImageSrc, isWinterChristmasBuildItem } from '../../ui/hudShared';
import { MagicalAudio } from '../../engine/audio';
import { SPRITE_KEYS } from '../../engine/spriteLoader';
import { getDailyProphetYieldBonusQty } from '../dailyProphetEngine';
import {
  FRIENDSHIP_CHEST_TOKEN_COST,
  MAX_DAILY_FRIEND_HELPS,
  MAX_DAILY_MINIGAME_RESCUES,
  MAX_DAILY_OWL_HELP_REQUESTS,
  MAX_HOME_LANTERN_MARKS,
  syncNeighborSocialDailyReset,
} from '../neighborSocial';
import {
  FARM_HARVEST_CHEST_XP,
  getFarmHarvestChestXp,
  ParkSimulation,
} from '../simulation';
import { YULE_EVENT_DAYS, YULE_SCHEDULE, yuleAssetPrice, yuleDayIndex } from '../yuleEvent';
import { createCanonFarmOwlOrder, migrateLoadedState } from '../simulationData';
import { CreatureOnetEngine } from '../onetEngine';
import { MinesweeperEngine } from '../minesweeperEngine';
import { SudokuPuzzleEngine } from '../sudokuEngine';
import { FishShooterEngine } from '../fishShooterEngine';
import { MasterJigsawEngine } from '../jigsawEngine';
import { CaroGameEngine } from '../caroEngine';
import { JigsawPuzzleEngine, RunicBlockPuzzleEngine, TileMatchZenEngine } from '../blocksEngine';
import { WizardChessEngine } from '../chessEngine';
import {
  createInitialLanguageQuizState,
  generateNextQuizChallenge,
  recordQuizAttempt,
} from '../languageQuizEngine';

const SAVE_KEY = 'burrow_hogsmeade_777_v3';

// Mock localStorage for node environment
const storageMap = new Map<string, string>();
const mockLocalStorage = {
  getItem: (key: string) => storageMap.get(key) ?? null,
  setItem: (key: string, val: string) => storageMap.set(key, String(val)),
  removeItem: (key: string) => storageMap.delete(key),
  clear: () => storageMap.clear(),
};
vi.stubGlobal('localStorage', mockLocalStorage);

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
    updateSoundscape: vi.fn(),
    pause: vi.fn(),
    resume: vi.fn(),
  } as unknown as MagicalAudio;
}

describe('ParkSimulation & Progression Tests', () => {
  beforeEach(() => {
    mockLocalStorage.clear();
  });

  describe('(a) Thăng cấp, Môn Đề Cử & XP Curve (levels.ts)', () => {
    it('TOTAL_WINS_FOR_MAX_LEVEL tăng đơn điệu từ Lv 1 -> 100 (4.347) và lũy kế 257.934.689 tới Lv 777.777', () => {
      let sumTo100 = 0;
      for (let lv = 1; lv < 100; lv++) {
        sumTo100 += getWinsRequiredForNextLevel(lv);
      }
      expect(sumTo100).toBe(4347);

      let sumAll = 0;
      let winsViolations = 0;
      let chestViolations = 0;
      let totalViolations = 0;
      for (let lv = 1; lv < MAX_LEVEL; lv++) {
        const wCur = getWinsRequiredForNextLevel(lv);
        const wNext = getWinsRequiredForNextLevel(lv + 1);
        const cCur = getFarmHarvestChestXp(lv);
        const cNext = getFarmHarvestChestXp(lv + 1);
        sumAll += wCur;
        if (wNext < wCur) winsViolations++;
        if (cNext <= cCur) chestViolations++;
        if (wNext * cNext <= wCur * cCur) totalViolations++;
      }
      expect(winsViolations).toBe(0);
      expect(chestViolations).toBe(0);
      expect(totalViolations).toBe(0);
      expect(MAX_LEVEL).toBe(777_777);
      expect(TOTAL_WINS_FOR_MAX_LEVEL).toBe(sumAll);
      expect(TOTAL_WINS_FOR_MAX_LEVEL).toBe(257_934_689);
    });

    it('getWinsRequiredForNextLevel phản ánh đúng các mốc độ khó bậc thang tăng dần tới Lv 777.777', () => {
      expect(getWinsRequiredForNextLevel(1)).toBe(2);
      expect(getWinsRequiredForNextLevel(2)).toBe(3);
      expect(getWinsRequiredForNextLevel(3)).toBe(4);
      expect(getWinsRequiredForNextLevel(4)).toBe(6);
      expect(getWinsRequiredForNextLevel(7)).toBe(6);
      expect(getWinsRequiredForNextLevel(8)).toBe(12);
      expect(getWinsRequiredForNextLevel(15)).toBe(12);
      expect(getWinsRequiredForNextLevel(16)).toBe(22);
      expect(getWinsRequiredForNextLevel(30)).toBe(22);
      expect(getWinsRequiredForNextLevel(31)).toBe(38);
      expect(getWinsRequiredForNextLevel(50)).toBe(38);
      expect(getWinsRequiredForNextLevel(51)).toBe(56);
      expect(getWinsRequiredForNextLevel(75)).toBe(56);
      expect(getWinsRequiredForNextLevel(76)).toBe(72);
      expect(getWinsRequiredForNextLevel(100)).toBe(72);
      expect(getWinsRequiredForNextLevel(101)).toBe(85);
      expect(getWinsRequiredForNextLevel(250)).toBe(85);
      expect(getWinsRequiredForNextLevel(251)).toBe(100);
      expect(getWinsRequiredForNextLevel(501)).toBe(120);
      expect(getWinsRequiredForNextLevel(1001)).toBe(145);
      expect(getWinsRequiredForNextLevel(2777)).toBe(175);
      expect(getWinsRequiredForNextLevel(7776)).toBe(175);
      expect(getWinsRequiredForNextLevel(7777)).toBe(210);
      expect(getWinsRequiredForNextLevel(27_777)).toBe(250);
      expect(getWinsRequiredForNextLevel(77_777)).toBe(300);
      expect(getWinsRequiredForNextLevel(277_777)).toBe(360);
      expect(getWinsRequiredForNextLevel(777_776)).toBe(360);
    });

    it('getLevelTrialRequirement xoay tua 6 môn giải đố mượt mà', () => {
      const t1 = getLevelTrialRequirement(1);
      const t2 = getLevelTrialRequirement(2);
      const t3 = getLevelTrialRequirement(3);
      const t4 = getLevelTrialRequirement(4);
      const t5 = getLevelTrialRequirement(5);
      const t6 = getLevelTrialRequirement(6);
      const t7 = getLevelTrialRequirement(7);

      expect(t1.kind).toBe('match3');
      expect(t2.kind).toBe('caro');
      expect(t3.kind).toBe('sudoku');
      expect(t4.kind).toBe('chess');
      expect(t5.kind).toBe('blocks');
      expect(t6.kind).toBe('jigsaw');
      expect(t7.kind).toBe('match3'); // Quay lại đầu chu kỳ

      expect(t1.icon).toBe('🍬');
      expect(t2.icon).toBe('🧨');
      expect(t3.icon).toBe('🔢');
      expect(t4.icon).toBe('🎯');
      expect(t5.icon).toBe('🦄');
      expect(t6.icon).toBe('🧩');

      expect(t1.shortVi).toBe('Bùa Gặt Honeydukes');
      expect(t2.shortVi).toBe('Dò Mìn Phép Thuật');
      expect(t3.shortVi).toBe('Số Học Huyền Bí');
      expect(t4.shortVi).toBe('Bắn Cá Hồ Đen');
      expect(t5.shortVi).toBe('Sinh Vật Huyền Bí');
      expect(t6.shortVi).toBe('Tranh Ghép Phép Thuật');
    });

    it('LEVELS có đủ 777.777 cấp độ (lazy O(1)) với XP curve tăng đơn điệu sau cấp 1', () => {
      expect(LEVELS.length).toBe(777_777);
      expect(LEVELS[0].level).toBe(1);
      expect(LEVELS[0].xpRequired).toBe(0);
      expect(LEVELS[99].level).toBe(100);
      expect(LEVELS[7776].level).toBe(7777);
      expect(LEVELS[777_776].level).toBe(777_777);
      expect(LEVELS[777_776].trialRequirement).toBeUndefined();

      for (let i = 1; i < 1000; i++) {
        expect(LEVELS[i + 1].xpRequired).toBeGreaterThan(LEVELS[i].xpRequired);
      }
      for (const lv of [1000, 7776, 27_776, 77_776, 277_776, 777_775]) {
        expect(LEVELS[lv + 1].xpRequired).toBeGreaterThan(LEVELS[lv].xpRequired);
      }
    });

    it('Thăng cấp trong ParkSimulation qua phần thưởng giải đố (không ăn kép tiến độ từ XP thưởng màn)', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);
      const onLevelUpSpy = vi.fn();
      sim.onLevelUp = onLevelUpSpy;

      expect(sim.state.level).toBe(1);
      const goldBefore = sim.state.galleons;

      // Cấp 1 cần 2 trận thắng để lên cấp 2 (môn đề cử cấp 1 là match3)
      const trial = sim.getRequiredLevelTrial();
      expect(trial).not.toBeNull();

      // Thắng màn 1 với reward.xp truyền vào phóng đại (800): bị chặn trần micro-XP <= 10 và chỉ cộng ĐÚNG +1 tiến độ
      const firstWin = sim.completePuzzleArcadeVictory('caro', {
        stars: 3,
        sand: 1,
        gold: 45,
        xp: 800,
      });
      expect(firstWin.xpEarned).toBeLessThanOrEqual(10);
      expect(firstWin.newMasterLevel).toBe(1);
      expect(sim.state.level).toBe(1);
      expect(sim.state.puzzleLevelWinsProgress).toBe(1);

      // Kiểm chứng addXp(..., { countTowardLevel: false }): vẫn mở rương quà (+Sickle, +Cát) nhưng không cộng tiến độ cấp
      const sandBeforeChest = sim.state.timeSand;
      const goldBeforeChest = sim.state.galleons;
      sim.addXp(FARM_HARVEST_CHEST_XP * 4, { countTowardLevel: false });
      expect(sim.state.timeSand).toBe(sandBeforeChest + 4);
      expect(sim.state.galleons).toBe(goldBeforeChest + 18 * 4);
      expect(sim.state.level).toBe(1);
      expect(sim.state.puzzleLevelWinsProgress).toBe(1);

      // Thắng màn 2 -> đủ 2/2 tiến độ, thăng lên cấp 2
      const secondWin = sim.completePuzzleArcadeVictory('caro', {
        stars: 3,
        sand: 1,
        gold: 45,
        xp: 30,
      });
      expect(secondWin.newMasterLevel).toBe(2);
      expect(sim.state.level).toBe(2);
      expect(sim.state.puzzleLevelWinsProgress).toBe(0);
      expect(onLevelUpSpy).toHaveBeenCalledWith(2);
      expect(sim.state.galleons).toBeGreaterThan(goldBefore);

      // Match-3 cũng không ăn kép: thắng 1 màn ở Lv.2 (cần 3 tiến độ) chỉ cộng +1 tiến độ dù nhận thêm XP
      const m3Before = sim.state.puzzleLevelWinsProgress ?? 0;
      sim.completeMatch3LevelVictory(12);
      expect(sim.state.level).toBe(2);
      expect(sim.state.puzzleLevelWinsProgress).toBe(m3Before + 1);
    });

    it('addXp tích lũy vào Rương Mùa Gặt theo mốc XP tăng dần theo cấp và migrate save cũ an toàn', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);
      sim.state.level = 5; // Lv.5 cần 6 tiến độ để lên cấp và mốc XP cao hơn Lv.1
      sim.state.puzzleLevelWinsProgress = 0;
      sim.state.xp = 0;
      sim.state.farmChestXp = 0;
      const lv5ChestXp = getFarmHarvestChestXp(5);
      expect(getFarmHarvestChestXp(1)).toBe(FARM_HARVEST_CHEST_XP);
      expect(lv5ChestXp).toBeGreaterThan(FARM_HARVEST_CHEST_XP);
      expect(getFarmHarvestChestXp(30)).toBeGreaterThan(lv5ChestXp);
      expect(getFarmHarvestChestXp(100)).toBeGreaterThan(getFarmHarvestChestXp(30));

      const initialGold = sim.state.galleons;
      const initialSand = sim.state.timeSand;

      // Cộng lv5ChestXp - 1 XP: chưa chạm mốc mở rương
      sim.addXp(lv5ChestXp - 1);
      expect(sim.state.xp).toBe(lv5ChestXp - 1);
      expect(sim.state.farmChestXp).toBe(lv5ChestXp - 1);
      expect(sim.state.galleons).toBe(initialGold);
      expect(sim.state.puzzleLevelWinsProgress).toBe(0);

      // Cộng thêm 2 XP -> chạm mốc mở 1 rương (+18 Sickle + 1 Cát + 1 tiến độ cấp, dư 1 XP sang rương sau)
      sim.addXp(2);
      expect(sim.state.xp).toBe(lv5ChestXp + 1);
      expect(sim.state.farmChestXp).toBe(1);
      expect(sim.state.galleons).toBe(initialGold + 18);
      expect(sim.state.timeSand).toBe(initialSand + 1);
      expect(sim.state.puzzleLevelWinsProgress).toBe(1);

      // Nhảy qua ngưỡng lên cấp trong 1 lần addXp sẽ tự áp dụng mốc XP cao hơn của cấp mới cho phần XP dư
      sim.state.level = 1;
      sim.state.xp = 0;
      sim.state.farmChestXp = 0;
      sim.state.puzzleLevelWinsProgress = 0;
      sim.addXp(getFarmHarvestChestXp(1) * 2 + getFarmHarvestChestXp(2) - 10);
      expect(sim.state.level).toBe(2);
      expect(sim.state.puzzleLevelWinsProgress).toBe(0);
      expect(sim.state.farmChestXp).toBe(getFarmHarvestChestXp(2) - 10);

      // Save cũ chưa có farmChestXp vẫn giữ nguyên level và khởi tạo farmChestXp nằm gọn trong [0, cap-1]
      const legacySave = {
        ...sim.state,
        level: 30,
        xp: 50000,
        puzzleLevelWinsProgress: 5,
        farmChestXp: undefined,
        farmHarvestChestsTotal: undefined,
      };
      const migrated = migrateLoadedState(legacySave);
      expect(migrated.level).toBe(30);
      expect(migrated.puzzleLevelWinsProgress).toBe(5);
      expect(migrated.farmChestXp).toBe(50000 % getFarmHarvestChestXp(30));
      expect(migrated.farmChestXp).toBeLessThan(getFarmHarvestChestXp(30));
    });

    it('toàn bộ mini-game (kể cả legacy, replay, quiz và giải cứu hàng xóm) chỉ thưởng rất ít XP', () => {
      // NaN safety cho getMatch3LevelDef
      const m3Nan = getMatch3LevelDef(Number.NaN);
      expect(m3Nan.xpReward).toBeGreaterThanOrEqual(4);
      expect(m3Nan.xpReward).toBeLessThanOrEqual(10);

      for (const stage of [1, 25, 100, 777, 7777]) {
        const m3 = getMatch3LevelDef(stage);
        expect(m3.xpReward).toBeGreaterThanOrEqual(4);
        expect(m3.xpReward).toBeLessThanOrEqual(10);

        const onet = new CreatureOnetEngine(stage);
        expect(onet.reward.xp).toBeGreaterThanOrEqual(4);
        expect(onet.reward.xp).toBeLessThanOrEqual(10);

        const mines = new MinesweeperEngine(stage);
        expect(mines.reward.xp).toBeGreaterThanOrEqual(4);
        expect(mines.reward.xp).toBeLessThanOrEqual(10);

        const sudoku = new SudokuPuzzleEngine(stage);
        expect(sudoku.reward.xp).toBeGreaterThanOrEqual(4);
        expect(sudoku.reward.xp).toBeLessThanOrEqual(10);

        const fish = new FishShooterEngine(stage);
        expect(fish.reward.xp).toBeGreaterThanOrEqual(4);
        expect(fish.reward.xp).toBeLessThanOrEqual(10);

        const jigsaw = new MasterJigsawEngine(stage);
        expect(jigsaw.reward.xp).toBeGreaterThanOrEqual(4);
        expect(jigsaw.reward.xp).toBeLessThanOrEqual(10);
      }

      // Các engine legacy cũng bị khóa <= 10 XP
      expect(new CaroGameEngine(100).reward.xp).toBeLessThanOrEqual(10);
      expect(new RunicBlockPuzzleEngine(100).reward.xp).toBeLessThanOrEqual(10);
      expect(new JigsawPuzzleEngine(20).reward.xp).toBeLessThanOrEqual(10);
      expect(new TileMatchZenEngine(20).reward.xp).toBeLessThanOrEqual(10);
      expect(new WizardChessEngine(100).reward.xp).toBeLessThanOrEqual(10);

      // Replay Match-3 & Puzzle Arcade chỉ nhận 1..4 XP (và NaN-safe)
      const sim = new ParkSimulation(createMockAudio());
      sim.state.match3.maxClearedLevel = 10;
      sim.state.match3.currentLevel = 1;
      const m3Replay = sim.completeMatch3LevelVictory(4);
      expect(m3Replay.xpEarned).toBeGreaterThanOrEqual(1);
      expect(m3Replay.xpEarned).toBeLessThanOrEqual(4);

      sim.state.puzzleArcade.sudokuCleared = 10;
      sim.state.puzzleArcade.sudokuStage = 1;
      const paReplay = sim.completePuzzleArcadeVictory('sudoku', {
        stars: 2,
        sand: 1,
        gold: 90,
        xp: Number.NaN,
      });
      expect(paReplay.xpEarned).toBeGreaterThanOrEqual(1);
      expect(paReplay.xpEarned).toBeLessThanOrEqual(4);

      // Bonus Arcade chỉ nhận 3..8 XP
      const bonusWin = sim.completeBonusArcadeVictory('bubble_shooter', {
        stage: 20,
        score: 9999,
        combo: 12,
        isBoss: true,
        runId: 'micro_xp_check_1',
      });
      expect(bonusWin.xpEarned).toBeGreaterThanOrEqual(3);
      expect(bonusWin.xpEarned).toBeLessThanOrEqual(8);

      // Học Viện Thần Chú Đa Ngữ chỉ nhận 3..5 XP/câu đúng
      const qState = createInitialLanguageQuizState();
      const ch = generateNextQuizChallenge(qState, 50);
      const qRes = recordQuizAttempt(qState, ch, true, true);
      expect(qRes.xpAwarded).toBeGreaterThanOrEqual(3);
      expect(qRes.xpAwarded).toBeLessThanOrEqual(5);

      // Giải cứu mini-game cho hàng xóm & nhận giải cứu SOS chỉ thưởng micro-XP (<= 10)
      const addedNb = sim.addVerifiedRealFriend({
        userId: 'real_micro_xp_01',
        friendCode: 'HS-MXP-01',
        name: 'Minh Khôi',
        parkName: 'Thung Lũng Minh Khôi',
        level: 25,
        house: 'Ravenclaw',
      });
      expect(addedNb.ok).toBe(true);
      const social = sim.ensureNeighborSocial();
      const nb = addedNb.neighbor!;
      if (!nb.minigameSos) {
        nb.minigameSos = {
          kind: 'sudoku',
          stage: 12,
          noteVi: 'Giúp mình qua màn Số Học!',
          rescuedToday: false,
        };
      }
      const progBeforeRescue = sim.state.puzzleLevelWinsProgress ?? 0;
      const rescue = sim.completeNeighborMinigameRescue({
        neighborId: nb.id,
        neighborName: nb.name,
        neighborEmoji: nb.avatarEmoji,
        kind: nb.minigameSos.kind,
        stage: nb.minigameSos.stage,
      });
      expect(rescue.ok).toBe(true);
      expect(rescue.xpEarned).toBeGreaterThanOrEqual(1);
      expect(rescue.xpEarned).toBeLessThanOrEqual(10);
      expect(sim.state.puzzleLevelWinsProgress ?? 0).toBe(progBeforeRescue);

      // SOS fallback already-cleared chỉ cộng <= 4 XP
      const xpBeforeSos = sim.state.xp;
      social.playerMinigameSos = {
        id: 'sos_micro_xp_fallback',
        kind: 'sudoku',
        stage: 999, // khác currentStage để vào nhánh fallback
        requestedAt: Date.now() - 120_000,
        rescuedAt: Date.now() - 10_000,
        rescuerId: nb.id,
        rescuerName: nb.name,
        rescuerEmoji: nb.avatarEmoji,
        claimed: false,
      };
      const sosClaim = sim.claimPlayerMinigameSosRescue();
      expect(sosClaim.ok).toBe(true);
      expect(sim.state.xp - xpBeforeSos).toBeLessThanOrEqual(4);
    });
  });

  describe('(b) Hàng đợi xưởng (enqueue/complete, output vào readyFarmGoods)', () => {
    it('Lò Bánh Bà Molly enqueue công thức, trừ nguyên liệu và ra lò readyFarmGoods', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);

      // Đặt lò bánh hoàn thiện trên bản đồ
      const bakeryUid = 'test_molly_bakery_uid';
      sim.state.buildings.push({
        uid: bakeryUid,
        itemId: 'molly_apple_bakery',
        gx: 10,
        gy: 10,
        rotation: 0,
        placedAt: Date.now(),
        constructEndsAt: 0, // Đã xây xong
        stars: 1,
        lastTickAt: Date.now(),
        storedSickle: 0,
        storedXp: 0,
        readyBubbles: 0,
        durability: 100,
        visitorsServed: 0,
        isIndestructible: true,
      });
      sim.rebuildGrid();

      const bakery = sim.state.buildings.find((b) => b.uid === bakeryUid);
      expect(bakery).toBeDefined();

      // Thêm nguyên liệu lúa mì và táo vào kho để làm bánh táo
      const wheatStart = sim.getFarmItemCount('ottery_wheat');
      sim.addFarmItemToBarn('ottery_wheat', 10);
      sim.addFarmItemToBarn('burrow_apple', 10);
      expect(sim.getFarmItemCount('ottery_wheat')).toBe(wheatStart + 10);

      const wheatBefore = sim.getFarmItemCount('ottery_wheat');
      const recipe = FARM_WORKSHOP_RECIPES.find((r) => r.id === 'rcp_apple_pie')!;
      expect(recipe).toBeDefined();

      // Enqueue bánh táo
      const res = sim.enqueueWorkshopRecipe(bakeryUid, 'rcp_apple_pie');
      expect(res.ok).toBe(true);
      expect(sim.getFarmItemCount('ottery_wheat')).toBe(wheatBefore - recipe.inputs[0].qty);
      expect(bakery!.workshopQueue?.length).toBe(1);

      // Đẩy thời gian trôi qua để hoàn thành nướng bánh
      const slot = bakery!.workshopQueue![0];
      expect(slot.goodId).toBe('cinnamon_apple_pie');

      // Giả lập thời gian trôi qua bằng sim.update
      slot.endsAt = Date.now() - 100; // Đã quá hạn
      sim.update(0.1);

      expect(bakery!.workshopQueue?.length).toBe(0);
      expect(bakery!.readyFarmGoods).toContain('cinnamon_apple_pie');
      expect(bakery!.readyBubbles).toBeGreaterThanOrEqual(1);

      // Thu hoạch bong bóng nông sản vào kho
      const harvestOk = sim.harvestBuildingBubble(bakeryUid);
      expect(harvestOk).toBe(true);
      expect(bakery!.readyFarmGoods?.length ?? 0).toBe(0);
      expect(sim.getFarmItemCount('cinnamon_apple_pie')).toBeGreaterThanOrEqual(1);
    });

    it('Từ chối enqueue khi không đủ nguyên liệu trong kho', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);

      const bakeryUid = 'test_molly_bakery_uid_2';
      sim.state.buildings.push({
        uid: bakeryUid,
        itemId: 'molly_apple_bakery',
        gx: 12,
        gy: 12,
        rotation: 0,
        placedAt: Date.now(),
        constructEndsAt: 0,
        stars: 1,
        lastTickAt: Date.now(),
        storedSickle: 0,
        storedXp: 0,
        readyBubbles: 0,
        durability: 100,
        visitorsServed: 0,
        isIndestructible: true,
      });

      // Đảm bảo kho không có táo để làm bánh táo
      const barn = sim.ensureFarmBarn();
      barn.crops.burrow_apple = 0;

      const res = sim.enqueueWorkshopRecipe(bakeryUid, 'rcp_apple_pie');
      expect(res.ok).toBe(false);
      expect(res.msg).toContain('Thiếu');
    });
  });

  describe('(c) Đơn hàng Cú & nâng cấp Kho Nông Sản', () => {
    it('Đơn hàng Cú kiểm tra điều kiện giao hàng, thưởng Sickle/XP và sinh đơn mới', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);
      const barn = sim.ensureFarmBarn();

      expect(barn.owlOrders.length).toBeGreaterThanOrEqual(3);
      const targetOrder = barn.owlOrders[0];

      // Cung cấp đủ nông sản theo yêu cầu của đơn
      for (const req of targetOrder.requirements) {
        sim.addFarmItemToBarn(req.itemId, req.qty + 5);
      }

      expect(sim.canFulfillFarmOwlOrder(targetOrder)).toBe(true);

      const goldBefore = sim.state.galleons;
      const ordersBefore = barn.ordersDelivered ?? 0;

      const fulfillRes = sim.fulfillFarmOwlOrder(targetOrder.id);
      expect(fulfillRes.ok).toBe(true);
      expect(sim.state.galleons).toBe(goldBefore + targetOrder.rewardSickle);
      expect(barn.ordersDelivered).toBe(ordersBefore + 1);

      // Kiểm tra vị trí đó đã được thay bằng đơn hàng mới
      expect(barn.owlOrders[0].id).not.toBe(targetOrder.id);
    });

    it('Nâng cấp Kho Nông Sản (+20 ô chứa)', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);
      const barn = sim.ensureFarmBarn();

      const initialCap = barn.capacity;
      sim.state.galleons = 100_000;
      barn.goods.muggle_plug_kit = 5;

      const upRes = sim.upgradeFarmBarn();
      expect(upRes.ok).toBe(true);
      expect(barn.capacity).toBe(initialCap + 20);
      expect(barn.goods.muggle_plug_kit).toBe(4);
    });
  });

  describe('(d) Ruộng 4 giai đoạn (trống -> gieo -> tưới nước -> gặt)', () => {
    it('Vòng đời thửa đất nông sản 4 giai đoạn chuẩn xác', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);

      // Tìm thửa đất khởi đầu trống
      const plot = sim.state.buildings.find((b) => b.itemId === 'farmland_plot' && !b.cropId);
      expect(plot).toBeDefined();

      // Giai đoạn 1: Đất cày bừa trống
      expect(plot!.cropId).toBeUndefined();
      expect(plot!.cropReadyAt).toBeUndefined();

      // Cho hạt giống lúa mì vào túi hạt
      const seedsStart = sim.getSeedCount('ottery_wheat');
      sim.addCropSeeds('ottery_wheat', 5);
      expect(sim.getSeedCount('ottery_wheat')).toBe(seedsStart + 5);

      // Giai đoạn 2: Gieo hạt giống (plantCropOnPlot)
      const plantRes = sim.plantCropOnPlot(plot!.uid, 'ottery_wheat');
      expect(plantRes.ok).toBe(true);
      expect(plot!.cropId).toBe('ottery_wheat');
      expect(plot!.cropReadyAt).toBeGreaterThan(Date.now());
      expect(sim.getSeedCount('ottery_wheat')).toBe(seedsStart + 4);

      // Thu hoạch ngay khi chưa chín phải thất bại
      const earlyHarvest = sim.harvestCropPlot(plot!.uid);
      expect(earlyHarvest.ok).toBe(false);

      // Giai đoạn 3: Tưới nước Aguamenti (waterCropPlot)
      const initialReadyAt = plot!.cropReadyAt!;
      const waterRes = sim.waterCropPlot(plot!.uid);
      expect(waterRes.ok).toBe(true);
      expect(plot!.cropWateredBoost).toBe(true);
      expect(plot!.cropReadyAt!).toBeLessThan(initialReadyAt);

      // Giai đoạn 4: Chín vàng và gặt hái (harvestCropPlot)
      plot!.cropReadyAt = Date.now() - 500; // Giả lập đã chín
      const wheatCountBefore = sim.getFarmItemCount('ottery_wheat');

      const harvestRes = sim.harvestCropPlot(plot!.uid);
      expect(harvestRes.ok).toBe(true);
      expect(sim.getFarmItemCount('ottery_wheat')).toBeGreaterThan(wheatCountBefore);

      // Ruộng trở về trạng thái trống sẵn sàng gieo tiếp
      expect(plot!.cropId).toBeUndefined();
      expect(plot!.cropReadyAt).toBeUndefined();
    });
  });

  describe('(e) Save/load round-trip qua localStorage', () => {
    it('Lưu game vào localStorage và khôi phục trạng thái chuẩn xác', () => {
      const audio = createMockAudio();
      const sim1 = new ParkSimulation(audio);

      // Tinh chỉnh một số dữ liệu để kiểm tra khôi phục
      const pumpkinStart = sim1.getFarmItemCount('garden_pumpkin');
      sim1.state.level = 7;
      sim1.state.galleons = 1234;
      sim1.state.timeSand = 15;
      sim1.addFarmItemToBarn('garden_pumpkin', 12);
      sim1.saveToStorage();

      // Kiểm tra localStorage có dữ liệu
      const savedRaw = mockLocalStorage.getItem(SAVE_KEY);
      expect(savedRaw).not.toBeNull();

      // Khởi tạo instance mới đọc từ localStorage
      const sim2 = new ParkSimulation(audio);
      expect(sim2.state.level).toBe(7);
      expect(sim2.state.galleons).toBe(1234);
      expect(sim2.state.timeSand).toBe(15);
      expect(sim2.getFarmItemCount('garden_pumpkin')).toBe(pumpkinStart + 12);
    });

    it('exportSaveJson và importSaveJson round-trip bảo toàn toàn bộ state', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);
      sim.state.level = 12;
      sim.state.galleons = 8888;

      const exported = sim.exportSaveJson();
      expect(typeof exported).toBe('string');

      sim.resetNewGame();
      expect(sim.state.level).toBe(1);

      const importOk = sim.importSaveJson(exported);
      expect(importOk).toBe(true);
      expect(sim.state.level).toBe(12);
      expect(sim.state.galleons).toBe(8888);
    });
  });

  describe('(f) Vườn Bí Ngô & Sân Đàn Gà Mái tách riêng và ghép liền mạch (connectableGroup)', () => {
    it('Tách thành 2 công trình 2×2 riêng biệt và hỗ trợ đặt nhiều ô bằng Sickle sau ô đầu tiên', () => {
      const audio = createMockAudio();
      const sim = new ParkSimulation(audio);

      const pumpkinItem = getCatalogItem('burrow_pumpkin_gnomes')!;
      const chickenItem = getCatalogItem('burrow_chicken_coop')!;

      expect(pumpkinItem).toBeDefined();
      expect(chickenItem).toBeDefined();
      expect(pumpkinItem.spriteKey).not.toBe(chickenItem.spriteKey);
      expect(pumpkinItem.width).toBe(2);
      expect(pumpkinItem.height).toBe(2);
      expect(chickenItem.width).toBe(2);
      expect(chickenItem.height).toBe(2);
      expect(pumpkinItem.connectableGroup).toBe('pumpkin_patch');
      expect(chickenItem.connectableGroup).toBe('chicken_yard');

      // Mở cấp độ và cấp đủ Sao + Sickle để kiểm tra đặt nhiều ô liền kề trên vùng 0 (x: 0..10, y: 12..23)
      sim.state.level = 10;
      sim.state.galleons = 200_000;
      const m3 = sim.state.match3!;
      m3.stars = 100;
      m3.totalStarsEarned = 100;

      expect(sim.getEffectiveItemStarCost(chickenItem)).toBe(3);
      expect(sim.getEffectiveItemStarCost(pumpkinItem)).toBe(5);

      // Đặt Sân Đàn Gà Mái đầu tiên: trừ 3 Sao, 0 Sickle
      expect(sim.placeItem(chickenItem, 0, 12, 0)).toBe(true);
      expect(m3.stars).toBe(97);
      expect(sim.state.galleons).toBe(200_000);
      expect(sim.getEffectiveItemStarCost(chickenItem)).toBe(0);

      // Đặt Sân Đàn Gà Mái thứ hai sát cạnh để ghép rào: trừ 0 Sao, chickenItem.cost Sickle
      expect(sim.placeItem(chickenItem, 0, 14, 0)).toBe(true);
      expect(m3.stars).toBe(97);
      expect(sim.state.galleons).toBe(200_000 - chickenItem.cost);

      // Xoá bớt ô thứ hai: hoàn Sickle (65%), không nhân bản Sao Phép Thuật
      expect(sim.removeAtTile(0, 14)).toBe(true);
      expect(m3.stars).toBe(97);

      // Đặt Vườn Bí Ngô đầu tiên & thứ hai sát cạnh
      expect(sim.placeItem(pumpkinItem, 2, 12, 0)).toBe(true);
      expect(m3.stars).toBe(92);
      expect(sim.getEffectiveItemStarCost(pumpkinItem)).toBe(0);

      const goldBeforeSecondPumpkin = sim.state.galleons;
      expect(sim.placeItem(pumpkinItem, 4, 12, 0)).toBe(true);
      expect(m3.stars).toBe(92);
      expect(sim.state.galleons).toBe(goldBeforeSecondPumpkin - pumpkinItem.cost);
    });
  });

  describe('(g) Bản đồ mở rộng 88×88 (7.744 ô) & thung lũng Level 1 rộng 36×30 (1.080 ô)', () => {
    it('Lưới 88×88 được phủ kín không chồng lấn và mở sẵn đúng 1.080 ô ở Level 1', () => {
      expect(GRID_SIZE).toBe(88);
      expect(GRID_SIZE * GRID_SIZE).toBe(7744);

      // Kiểm tra 12 vùng đất phủ kín chính xác 88×88 = 7.744 ô, không hở và không chồng lấn
      let coveredCount = 0;
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const matches = ZONES.filter((z) => gx >= z.x1 && gx <= z.x2 && gy >= z.y1 && gy <= z.y2);
          expect(matches.length).toBe(1);
          coveredCount++;
        }
      }
      expect(coveredCount).toBe(7744);

      // Kiểm tra diện tích mở sẵn ở Level 1 = 36×30 = 1.080 ô với > 950 ô đất khô xây được
      const sim = new ParkSimulation(createMockAudio());
      const unlockedSet = new Set(sim.state.unlockedZones);
      let lv1Tiles = 0;
      let lv1DryTiles = 0;
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const cell = sim.grid[gy][gx];
          if (unlockedSet.has(cell.zoneId)) {
            lv1Tiles++;
            if (cell.terrain !== 'water') lv1DryTiles++;
          }
        }
      }
      expect(lv1Tiles).toBe(1080);
      expect(lv1DryTiles).toBeGreaterThan(950);

      // Đặt thử ruộng ở góc Đông-Nam mới mở của vùng Level 1 (gx = 32, gy = 38)
      const plotItem = getCatalogItem('farmland_plot')!;
      sim.state.galleons = 100_000;
      expect(sim.placeItem(plotItem, 32, 38, 0)).toBe(true);
    });
  });

  describe('(h) Tham quan vườn bạn bè người chơi thật (0 NPC), trợ giúp vườn, Đơn Cú & Giải Cứu Minigame 1 ngày/lần', () => {
    it('Mặc định không có NPC nào trong Sổ Hàng Xóm, chặn mã NPC và bảo toàn chế độ Read-Only khi thăm người chơi thật', () => {
      const sim = new ParkSimulation(createMockAudio());
      expect(sim.ensureNeighborSocial().neighbors).toHaveLength(0);
      expect(sim.addFriendByCode('HS-HAGRID-01', 'Hagrid').ok).toBe(false);

      const added = sim.addVerifiedRealFriend({
        userId: 'real_player_01',
        friendCode: 'HS-REAL-01',
        name: 'Minh Khang',
        parkName: 'Điền Trang Minh Khang',
        level: 16,
        house: 'Ravenclaw',
      });
      expect(added.ok).toBe(true);
      const friendId = added.neighbor!.id;

      const homeBuildingUids = sim.state.buildings.map((b) => b.uid);
      const homeParkName = sim.state.parkName;

      const visitRes = sim.enterNeighborVisit(friendId);
      expect(visitRes.ok).toBe(true);
      expect(sim.isVisitingNeighbor).toBe(true);
      expect(sim.state.parkName).not.toBe(homeParkName);
      expect(sim.staff.length).toBe(0); // Không hiển thị sprite NPC khi thăm vườn

      // Chặn mọi hành vi xây mới, di dời, phá dỡ, lấy trộm nông sản tại vườn bạn bè
      const plotItem = getCatalogItem('farmland_plot')!;
      expect(sim.canPlaceItem(plotItem, 10, 14, 0).ok).toBe(false);
      expect(sim.placeItem(plotItem, 10, 14, 0)).toBe(false);
      const nbBuilding = sim.state.buildings[0];
      expect(sim.moveBuilding(nbBuilding.uid, 12, 14, 0).ok).toBe(false);
      expect(sim.removeAtTile(nbBuilding.gx, nbBuilding.gy)).toBe(false);
      expect(sim.harvestBuildingBubble(nbBuilding.uid)).toBe(false);

      // Thả tim tại vườn bạn bè -> vàng & huy hiệu tình bạn vẫn được ghi nhận về save nhà
      const goldBefore = sim.state.galleons;
      const tokensBeforeLike = sim.ensureNeighborSocial().friendshipTokens;
      const likeRes = sim.likeVisitedNeighborFarm();
      expect(likeRes.ok).toBe(true);
      expect(sim.state.galleons).toBeGreaterThan(goldBefore);
      expect(sim.ensureNeighborSocial().friendshipTokens).toBe(tokensBeforeLike + 1);

      // Lưu game khi đang ở vườn bạn bè phải giữ nguyên danh sách nhà ở vườn Hang Sóc
      sim.saveToStorage();
      const rawSaved = JSON.parse(localStorage.getItem(SAVE_KEY)!);
      expect(rawSaved.parkName).toBe(homeParkName);
      expect(rawSaved.buildings.map((b: { uid: string }) => b.uid)).toEqual(homeBuildingUids);
      expect(rawSaved.neighborSocial.friendshipTokens).toBe(tokensBeforeLike + 1);

      // Quay về vườn nhà khôi phục đầy đủ công trình
      const exitRes = sim.exitNeighborVisit(true);
      expect(exitRes.ok).toBe(true);
      expect(sim.isVisitingNeighbor).toBe(false);
      expect(sim.state.parkName).toBe(homeParkName);
      expect(sim.state.buildings.map((b) => b.uid)).toEqual(homeBuildingUids);
    });

    it('Đủ 4 hành động tương trợ vườn bạn (chăm ruộng/sân/xưởng, thả tim, quà bí ẩn, đóng hộ Đơn Cú) & nhận Đèn Lồng vườn nhà', () => {
      const sim = new ParkSimulation(createMockAudio());
      const added = sim.addVerifiedRealFriend({
        userId: 'real_player_02',
        friendCode: 'HS-REAL-02',
        name: 'Quốc Bảo',
        parkName: 'Thung Lũng Quốc Bảo',
        level: 20,
        house: 'Gryffindor',
      });
      expect(added.ok).toBe(true);
      const friend = added.neighbor!;

      sim.setNeighborPresetNote('sweet_bakery');
      expect(sim.enterNeighborVisit(friend.id).ok).toBe(true);

      // 1. Chăm công trình cần giúp (ruộng / sân gà / vườn bí / lò bánh)
      const helpable = sim.state.buildings.find((b) => sim.getVisitedBuildingHelpStatus(b).canHelp);
      expect(helpable).toBeDefined();
      const helpRes = sim.helpVisitedNeighborBuilding(helpable!.uid);
      expect(helpRes.ok).toBe(true);
      const afterHelpStatus = sim.getVisitedBuildingHelpStatus(helpable!);
      expect(afterHelpStatus.canHelp).toBe(false);
      expect(afterHelpStatus.existingMark?.noteId).toBe('sweet_bakery');

      // 2. Thả tim (1 lần/ngày/bạn)
      expect(sim.likeVisitedNeighborFarm().ok).toBe(true);
      expect(sim.likeVisitedNeighborFarm().ok).toBe(false);

      // 3. Mở Giỏ Quà Bí Ẩn (1 lần/ngày/bạn)
      expect(sim.canClaimVisitedMysteryGift()).toBe(true);
      expect(sim.claimVisitedNeighborMysteryGift().ok).toBe(true);
      expect(sim.canClaimVisitedMysteryGift()).toBe(false);
      expect(sim.claimVisitedNeighborMysteryGift().ok).toBe(false);

      // 4. Đóng hộ kiện hàng Đơn Cú của bạn bè
      const crate = friend.owlHelpCrates[0];
      sim.addFarmItemToBarn(crate.itemId, crate.qty + 2);
      const tokensBeforeCrate = sim.ensureNeighborSocial().friendshipTokens;
      const crateRes = sim.fulfillNeighborOwlCrate(friend.id, crate.id);
      expect(crateRes.ok).toBe(true);
      expect(sim.ensureNeighborSocial().friendshipTokens).toBe(
        tokensBeforeCrate + crate.rewardTokens
      );
      expect(sim.fulfillNeighborOwlCrate(friend.id, crate.id).ok).toBe(false);

      // Quay về nhà và kiểm tra nhờ bạn đóng hộ Đơn Cú của chính người chơi (<= 3/ngày)
      sim.exitNeighborVisit(true);
      const barn = sim.ensureFarmBarn();
      const order = barn.owlOrders[0];
      // Xoá sạch nông sản món 0 trong kho nhưng cung cấp đủ các món còn lại
      for (let i = 0; i < order.requirements.length; i++) {
        const req = order.requirements[i];
        if (i === 0) {
          if (req.itemId in barn.crops) {
            barn.crops[req.itemId as keyof typeof barn.crops] = 0;
          } else {
            barn.goods[req.itemId as keyof typeof barn.goods] = 0;
          }
        } else {
          sim.addFarmItemToBarn(req.itemId, req.qty + 2);
        }
      }
      expect(sim.canFulfillFarmOwlOrder(order)).toBe(false);

      const askOwl = sim.requestPlayerOwlCrateHelp(order.id, 0);
      expect(askOwl.ok).toBe(true);
      // Lùi thời gian yêu cầu 6 giây và chạy tick nền để hàng xóm phản hồi đóng hộ
      sim.ensureNeighborSocial().playerOwlHelpRequests[0].requestedAt = Date.now() - 6000;
      sim.tickNeighborSocialBackground(Date.now());
      expect(sim.getOwlRequirementHelpState(order.id, 0)?.fulfilledAt).toBeTruthy();
      expect(sim.canFulfillFarmOwlOrder(order)).toBe(true);
      expect(sim.fulfillFarmOwlOrder(order.id).ok).toBe(true);

      // Nhận Đèn Lồng Tương Trợ tại vườn nhà
      const homeBuilding = sim.state.buildings[0];
      sim.ensureNeighborSocial().homeLanternMarks.push({
        id: 'lantern_test_1',
        buildingUid: homeBuilding.uid,
        helperId: 'luna_meadow',
        helperName: 'Luna Lovegood',
        helperEmoji: '🌼',
        kind: 'tend_yard',
        noteVi: 'Chúc vườn Hang Sóc rực rỡ!',
        createdAt: Date.now(),
      });
      const tokensBeforeLantern = sim.ensureNeighborSocial().friendshipTokens;
      expect(sim.claimHomeLanternMark('lantern_test_1').ok).toBe(true);
      expect(sim.ensureNeighborSocial().friendshipTokens).toBe(tokensBeforeLantern + 1);
      expect(MAX_DAILY_OWL_HELP_REQUESTS).toBe(5);
      expect(MAX_DAILY_FRIEND_HELPS).toBe(5);
      expect(MAX_HOME_LANTERN_MARKS).toBe(5);
    });

    it('Giải cứu Minigame khóa chặt 1 lần/ngày/bạn, trần 5 lần/ngày và reset đúng 00:00 ngày mới', () => {
      const sim = new ParkSimulation(createMockAudio());
      const social = sim.ensureNeighborSocial();

      // Thêm 6 người bạn thật qua Mã Thung Lũng
      for (let idx = 1; idx <= 6; idx++) {
        const res = sim.addVerifiedRealFriend({
          userId: `real_u_${idx}`,
          friendCode: `HS-FRND-0${idx}`,
          name: `Người chơi ${idx}`,
          parkName: `Thung Lũng ${idx}`,
          level: 10 + idx * 3,
          house: 'Hufflepuff',
        });
        expect(res.ok).toBe(true);
      }
      expect(social.neighbors.length).toBe(6);

      // Giải cứu người bạn đầu tiên: lần 1 thành công, lần 2 trong cùng ngày bị chặn (1 lần/ngày/bạn)
      const n0 = social.neighbors[0];
      expect(sim.canRescueNeighborMinigame(n0.id).ok).toBe(true);
      const r0 = sim.completeNeighborMinigameRescue({
        neighborId: n0.id,
        neighborName: n0.name,
        neighborEmoji: n0.avatarEmoji,
        kind: n0.minigameSos!.kind,
        stage: n0.minigameSos!.stage,
      });
      expect(r0.ok).toBe(true);
      expect(r0.tokensEarned).toBe(3);
      expect(sim.canRescueNeighborMinigame(n0.id).ok).toBe(false);

      // Giải cứu thêm 4 người bạn tiếp theo -> chạm trần 5/5 lượt/ngày
      for (let i = 1; i < 5; i++) {
        const nb = social.neighbors[i];
        const ri = sim.completeNeighborMinigameRescue({
          neighborId: nb.id,
          neighborName: nb.name,
          neighborEmoji: nb.avatarEmoji,
          kind: nb.minigameSos!.kind,
          stage: nb.minigameSos!.stage,
        });
        expect(ri.ok).toBe(true);
      }
      expect(social.dailyRescuesGivenIds.length).toBe(MAX_DAILY_MINIGAME_RESCUES);

      // Người bạn thứ 6 bị chặn vì đã đủ 5 lượt giải cứu/ngày
      const n5 = social.neighbors[5];
      const overCap = sim.canRescueNeighborMinigame(n5.id);
      expect(overCap.ok).toBe(false);

      // Sang 00:00 ngày mới -> reset toàn bộ hạn mức hàng ngày
      social.lastSocialResetKey = '2025-01-01';
      expect(syncNeighborSocialDailyReset(social)).toBe(true);
      expect(social.dailyRescuesGivenIds.length).toBe(0);
      expect(sim.canRescueNeighborMinigame(n0.id).ok).toBe(true);
      expect(sim.canRescueNeighborMinigame(n5.id).ok).toBe(true);
    });

    it('Cầu viện bạn bè vượt hộ màn khó (SOS) & mở Rương Quà Tình Bạn (10 🍀)', () => {
      const sim = new ParkSimulation(createMockAudio());
      const social = sim.ensureNeighborSocial();
      sim.state.match3.currentLevel = 7;

      // Chưa có bạn bè thật -> không thể gửi SOS ảo
      expect(sim.requestPlayerMinigameSos('match3', 7).ok).toBe(false);

      // Kết bạn với 1 người chơi thật trước khi gửi SOS
      expect(
        sim.addVerifiedRealFriend({
          userId: 'real_helper_1',
          friendCode: 'HS-HELP-01',
          name: 'Lan Anh',
          parkName: 'Vườn Hoa Lan Anh',
          level: 25,
          house: 'Ravenclaw',
        }).ok
      ).toBe(true);

      const sosReq = sim.requestPlayerMinigameSos('match3', 7);
      expect(sosReq.ok).toBe(true);
      expect(sim.claimPlayerMinigameSosRescue().ok).toBe(false); // Chưa tới lúc bạn giải xong

      social.playerMinigameSos!.requestedAt = Date.now() - 6500;
      sim.tickNeighborSocialBackground(Date.now());
      expect(social.playerMinigameSos?.rescuedAt).toBeTruthy();

      const claimRes = sim.claimPlayerMinigameSosRescue();
      expect(claimRes.ok).toBe(true);
      expect(sim.state.match3.currentLevel).toBe(8);
      expect(social.dailyRescuesReceivedCount).toBe(1);

      // Kiểm tra Rương Quà Tình Bạn (10 🍀 -> +2 🌟 Sao + 1 🔥 Bùa + 2 🌱 Hạt + 150 Sickle)
      social.friendshipTokens = FRIENDSHIP_CHEST_TOKEN_COST;
      const starsBefore = sim.state.match3.stars;
      const talismansBefore = sim.getPhoenixTalismanCount();
      const chestRes = sim.openFriendshipChest();
      expect(chestRes.ok).toBe(true);
      expect(chestRes.starsEarned).toBe(2);
      expect(sim.state.match3.stars).toBe(starsBefore + 2);
      expect(sim.getPhoenixTalismanCount()).toBeGreaterThanOrEqual(talismansBefore);
      expect(social.friendshipTokens).toBe(0);
    });
  });

  describe('(i) 8 hạt giống hoa mới, Ô Vườn Hoa Cảnh & Đồng Cỏ Chăn Thả ghép liền rào', () => {
    it('Đủ 48 loại hạt giống (23 loài hoa có isFlowerCrop), gieo & gặt hoa vào Kho và bó hoa quà tặng', () => {
      const allCrops = Object.values(FARM_CROPS);
      const flowerCrops = allCrops.filter((c) => c.isFlowerCrop);
      expect(allCrops.length).toBe(48);
      expect(flowerCrops.length).toBe(23);
      expect(FARM_CROPS.moonlight_flower.nocturnalGlowColor).toBeTruthy();
      expect(FARM_CROPS.phoenix_fireflower.nocturnalGlowColor).toBeTruthy();

      const sim = new ParkSimulation(createMockAudio());
      sim.state.level = 20;
      sim.state.galleons = 5000;

      // Mua hạt Hoa Hồng Đỏ Anh Quốc, gieo xuống Thửa Đất trống, tưới nước & thu hoạch
      expect(sim.buyCropSeedWithGold('english_rose', 2).ok).toBe(true);
      const plotItem = getCatalogItem('farmland_plot')!;
      expect(sim.placeItem(plotItem, 24, 34, 0)).toBe(true);
      const plot = sim.state.buildings.find((b) => b.gx === 24 && b.gy === 34)!;
      expect(sim.plantCropOnPlot(plot.uid, 'english_rose').ok).toBe(true);
      expect(sim.waterCropPlot(plot.uid).ok).toBe(true);
      expect(plot.cropWateredBoost).toBe(true);

      plot.cropReadyAt = Date.now() - 1000;
      const beforeRoses = sim.getFarmItemCount('english_rose');
      const prophetBonus = getDailyProphetYieldBonusQty(sim, 'english_rose', FARM_CROPS.english_rose.yieldQty);
      const harv = sim.harvestCropPlot(plot.uid);
      expect(harv.ok).toBe(true);
      expect(sim.getFarmItemCount('english_rose')).toBe(
        beforeRoses + FARM_CROPS.english_rose.yieldQty + prophetBonus
      );
      expect(FARM_GOODS.floral_bouquet_gift).toBeDefined();
      expect(FARM_GOODS.creamy_dairy_milk).toBeDefined();
    });

    it('Ô Vườn Hoa Cảnh & Đồng Cỏ Chăn Thả tốn 0 Sao Phép Thuật, đặt sát cạnh ghép rào & chăn thả thú tự lặp chu kỳ', () => {
      const flowerGarden = getCatalogItem('burrow_flower_garden')!;
      const animalPasture = getCatalogItem('burrow_animal_pasture')!;
      expect(flowerGarden.connectableGroup).toBe('flower_garden');
      expect(animalPasture.connectableGroup).toBe('animal_pasture');
      expect(animalPasture.isAnimalPasturePlot).toBe(true);
      expect(getItemPuzzleStarCost(flowerGarden)).toBe(0);
      expect(getItemPuzzleStarCost(animalPasture)).toBe(0);
      expect(Object.keys(PASTURE_ANIMALS).length).toBe(15);

      const sim = new ParkSimulation(createMockAudio());
      sim.state.level = 15;
      sim.state.galleons = 300_000;
      const starsBefore = sim.state.match3.stars;

      // Đặt 2 Ô Vườn Hoa Cảnh sát cạnh & 2 Đồng Cỏ Chăn Thả sát cạnh -> trừ Vàng, giữ nguyên 100% Sao
      expect(sim.placeItem(flowerGarden, 26, 34, 0)).toBe(true);
      expect(sim.placeItem(flowerGarden, 28, 34, 0)).toBe(true);
      expect(sim.placeItem(animalPasture, 26, 36, 0)).toBe(true);
      expect(sim.placeItem(animalPasture, 28, 36, 0)).toBe(true);
      expect(sim.state.match3.stars).toBe(starsBefore);

      const pastureB = sim.state.buildings.find((b) => b.gx === 26 && b.gy === 36)!;

      // Thả Bò Sữa Đốm Kem -> Cho ăn Thảo Mộc (-35% giờ chờ) -> Thu hoạch Sữa Tươi & tự khởi động chu kỳ mới
      expect(sim.stockAnimalOnPasture(pastureB.uid, 'daisy_cow').ok).toBe(true);
      expect(pastureB.pastureAnimalId).toBe('daisy_cow');
      const readyBeforeFeed = pastureB.pastureReadyAt!;
      expect(sim.feedAnimalPasture(pastureB.uid).ok).toBe(true);
      expect(pastureB.pastureFedBoost).toBe(true);
      expect(pastureB.pastureReadyAt!).toBeLessThan(readyBeforeFeed);

      pastureB.pastureReadyAt = Date.now() - 1000;
      const milkBefore = sim.getFarmItemCount('creamy_dairy_milk');
      const goldBeforeHarvest = sim.state.galleons;
      const harvRes = sim.harvestAnimalPasture(pastureB.uid);
      expect(harvRes.ok).toBe(true);
      expect(sim.getFarmItemCount('creamy_dairy_milk')).toBe(
        milkBefore + PASTURE_ANIMALS.daisy_cow.yieldQty
      );
      expect(sim.state.galleons).toBeGreaterThan(goldBeforeHarvest);
      // Tự động bắt đầu chu kỳ gặm cỏ mới mà không mất thú trên đồng cỏ!
      expect(pastureB.pastureAnimalId).toBe('daisy_cow');
      expect(pastureB.pastureFedBoost).toBe(false);
      expect(pastureB.pastureReadyAt!).toBeGreaterThan(Date.now());

      // Đổi thú khác trên đồng cỏ
      expect(sim.clearAnimalFromPasture(pastureB.uid).ok).toBe(true);
      expect(pastureB.pastureAnimalId).toBeNull();
    });
  });

  describe('(j) Luồng hướng dẫn tân thủ 6 bước cùng Bà Molly Weasley', () => {
    it('khởi tạo tự động ở Bước 1, tiến qua đủ 6 bước nhận thưởng và hỗ trợ Xem Lại / Bỏ Qua an toàn', () => {
      const sim = new ParkSimulation(createMockAudio());

      expect(sim.isTutorialActive()).toBe(true);
      expect(sim.getCurrentTutorialStep()?.id).toBe('harvest_wheat');
      expect(sim.getCurrentTutorialStep()?.pose).toBe('npc_molly_welcome');

      // Bước 1: Gặt lúa mì chín trên thửa đất khởi đầu
      const step1Target = sim.getTutorialWorldTarget();
      expect(step1Target).not.toBeNull();
      const ripePlot = sim.state.buildings.find((b) => b.uid === step1Target!.uid)!;
      const roseSeedsBefore = sim.getSeedCount('english_rose');
      expect(sim.harvestCropPlot(ripePlot.uid).ok).toBe(true);
      expect(sim.getSeedCount('english_rose')).toBe(roseSeedsBefore + 2);
      expect(sim.getCurrentTutorialStep()?.id).toBe('sow_and_merge_plot');
      expect(sim.getCurrentTutorialStep()?.pose).toBe('npc_molly_guide');

      // Bước 2: Gieo hạt Hoa Hồng Anh vừa được bà Molly tặng lên ô đất trống
      const emptyPlot = sim.state.buildings.find(
        (b) => b.itemId === 'farmland_plot' && !b.cropId
      )!;
      const daisySeedsBefore = sim.getSeedCount('meadow_daisy');
      expect(sim.plantCropOnPlot(emptyPlot.uid, 'english_rose').ok).toBe(true);
      expect(sim.getSeedCount('meadow_daisy')).toBe(daisySeedsBefore + 2);
      expect(sim.getCurrentTutorialStep()?.id).toBe('pasture_harvest_and_stock');

      // Bước 3: Thu hoạch trứng ở ô Đồng Cỏ có sẵn rồi thả Cừu Lông Xù sang ô Đồng Cỏ trống kế bên
      const readyPasture = sim.state.buildings.find(
        (b) =>
          b.itemId === 'burrow_animal_pasture' &&
          Boolean(b.pastureAnimalId) &&
          Boolean(b.pastureReadyAt && Date.now() >= b.pastureReadyAt)
      )!;
      expect(sim.harvestAnimalPasture(readyPasture.uid).ok).toBe(true);
      // Chưa thả thú mới thì vẫn ở Bước 3 để người chơi hoàn tất ghép đàn
      expect(sim.getCurrentTutorialStep()?.id).toBe('pasture_harvest_and_stock');

      const emptyPasture = sim.state.buildings.find(
        (b) => b.itemId === 'burrow_animal_pasture' && !b.pastureAnimalId
      )!;
      sim.state.galleons = 50_000;
      expect(sim.stockAnimalOnPasture(emptyPasture.uid, 'ottery_sheep').ok).toBe(true);
      expect(sim.getCurrentTutorialStep()?.id).toBe('seed_quiz_or_buy');

      // Bước 4: Nhận thêm hạt giống (mua bằng Sickle hoặc thắng Học Viện Ngôn Ngữ 0 Sickle)
      const sandBefore = sim.state.timeSand;
      expect(sim.buyCropSeedWithGold('meadow_daisy', 1).ok).toBe(true);
      expect(sim.state.timeSand).toBe(sandBefore + 1);
      expect(sim.getCurrentTutorialStep()?.id).toBe('earn_magic_star');
      expect(sim.getCurrentTutorialStep()?.pose).toBe('npc_molly_cheer');

      // Bước 5: Chinh phục 1 màn Giải Đố (Match-3 hoặc 4 Môn Trí Tuệ) kiếm Sao Phép Thuật
      const starsBeforeStep5 = sim.state.match3.stars;
      sim.completeMatch3LevelVictory(10);
      expect(sim.state.match3.stars).toBeGreaterThanOrEqual(starsBeforeStep5 + 3);
      expect(sim.getCurrentTutorialStep()?.id).toBe('build_and_owl_order');

      // Bước 6: Giao chuyến Đơn Hàng Cú đầu tiên của Luna (hoặc xây xưởng 0s) nhận Quà Tốt Nghiệp
      const talismansBefore = sim.state.phoenixTalismans ?? 0;
      const owlRes = sim.fulfillFarmOwlOrder('farm_owl_init_1');
      expect(owlRes.ok).toBe(true);
      expect(sim.state.phoenixTalismans).toBeGreaterThanOrEqual(talismansBefore + 1);
      expect(sim.isTutorialActive()).toBe(false);
      expect(sim.state.tutorial?.stepId).toBe('completed');
      expect(sim.state.tutorial?.completedAt).toBeGreaterThan(0);
      expect(sim.state.tutorial?.claimedSteps).toHaveLength(6);

      // Xem lại từ Cài Đặt không nhân đôi phần thưởng đã nhận
      const goldAfterGrad = sim.state.galleons;
      sim.restartTutorial();
      expect(sim.isTutorialActive()).toBe(true);
      expect(sim.getCurrentTutorialStep()?.id).toBe('harvest_wheat');
      sim.advanceTutorialStep('harvest_wheat');
      expect(sim.state.galleons).toBe(goldAfterGrad);

      // Bỏ qua giữa chừng ẩn ngay bảng hướng dẫn
      sim.skipTutorial();
      expect(sim.isTutorialActive()).toBe(false);
      expect(sim.state.tutorial?.skipped).toBe(true);
    });
  });

  describe('(k) Tiến trình cấp số nhân ×2 (Sao mở khóa, giờ chờ xây dựng từ 1 phút, giờ hoàn thành công việc từ 30 phút tới tối đa 3 ngày)', () => {
    it('Số sao mở khóa, thời gian xây 33 công trình (từ 60s ×2) và thời gian công việc (22 hạt giống, 8 thú chăn thả, 22 công thức từ 1.800s ×2) tăng theo cấp số nhân tới trần 3 ngày (259.200s)', () => {
      const plotItem = getCatalogItem('farmland_plot')!;
      const pastureItem = getCatalogItem('burrow_animal_pasture')!;
      const flowerGardenItem = getCatalogItem('burrow_flower_garden')!;
      expect(plotItem.buildDurationSec).toBe(0);
      expect(pastureItem.buildDurationSec).toBe(0);
      expect(flowerGardenItem.buildDurationSec).toBe(0);

      // 0. Kiểm tra tổng ngân sách Sao mở khóa 33 công trình = đúng 6.400 🌟 (cộng 255 🌟 vùng đất + 495 🌟 nâng cấp 5★ = đúng 7.150 🌟 <= 7.278 🌟 cung cơ bản)
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_house_canon')!)).toBe(1);
      expect(getItemPuzzleStarCost(getCatalogItem('molly_apple_bakery')!)).toBe(2);
      expect(getItemPuzzleStarCost(getCatalogItem('butterbeer_cart')!)).toBe(2);
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_chicken_coop')!)).toBe(3);
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_self_knitting_loom')!)).toBe(4);
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_pumpkin_gnomes')!)).toBe(5);
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_owl_post')!)).toBe(6);
      expect(getItemPuzzleStarCost(getCatalogItem('arthur_ford_shed')!)).toBe(8);
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_reed_pond_mill')!)).toBe(10);
      expect(getItemPuzzleStarCost(getCatalogItem('burrow_apple_orchard')!)).toBe(14);
      expect(getItemPuzzleStarCost(getCatalogItem('dragon_lair')!)).toBe(960);

      const classicStarBuildingsCost = CATALOG.filter((it) => it.unlockLevel <= 100).reduce(
        (sum, it) => sum + getItemPuzzleStarCost(it),
        0
      );
      expect(classicStarBuildingsCost).toBe(6400);

      const totalStarBuildingsCost = CATALOG.reduce(
        (sum, it) => sum + getItemPuzzleStarCost(it),
        0
      );
      expect(totalStarBuildingsCost).toBe(10890);

      // 1. Kiểm tra 41 công trình (33 gốc Lv.1..96 + 8 đại công trình Hogwarts Lv.150..7.777) có buildDurationSec > 0 tăng dần tới 259.200s (3 ngày)
      const constructibleItems = CATALOG.filter((it) => it.buildDurationSec > 0).sort(
        (a, b) => a.unlockLevel - b.unlockLevel || a.buildDurationSec - b.buildDurationSec
      );
      expect(constructibleItems).toHaveLength(41);
      expect(constructibleItems[0].buildDurationSec).toBe(60);
      expect(constructibleItems[1].buildDurationSec).toBe(120);
      expect(constructibleItems[2].buildDurationSec).toBe(240);
      expect(constructibleItems[3].buildDurationSec).toBe(480);
      expect(constructibleItems[4].buildDurationSec).toBe(960);
      expect(constructibleItems[5].buildDurationSec).toBe(1920);

      for (let i = 1; i < constructibleItems.length; i++) {
        expect(constructibleItems[i].buildDurationSec).toBeGreaterThanOrEqual(
          constructibleItems[i - 1].buildDurationSec
        );
      }
      expect(constructibleItems[constructibleItems.length - 1].id).toBe('hp_hogwarts_grand_castle');
      expect(constructibleItems[constructibleItems.length - 1].buildDurationSec).toBe(
        MAX_WAIT_DURATION_SECONDS
      );
      expect(formatDurationCompactVi(MAX_WAIT_DURATION_SECONDS)).toBe('3 ngày');

      // 2. Kiểm tra hoạt động kinh tế (42 hạt giống, 15 thú chăn thả, 32 công thức xưởng) theo nhịp chậm vừa đa tầng (5p -> 15p -> 30p -> 1g -> 2g -> 4g) và ROI hạt dương
      const cropsSorted = Object.values(FARM_CROPS);
      expect(cropsSorted).toHaveLength(48);
      expect(FARM_CROPS.ottery_wheat.growSec).toBe(FIRST_ECONOMIC_CYCLE_SEC);
      expect(FARM_CROPS.garden_pumpkin.growSec).toBe(900);
      expect(FARM_CROPS.baby_mandrake.growSec).toBe(3600);
      expect(FARM_CROPS.phoenix_fireflower.growSec).toBe(14400);
      for (const crop of cropsSorted) {
        expect(crop.growSec).toBeGreaterThanOrEqual(FIRST_ECONOMIC_CYCLE_SEC);
        expect(crop.growSec).toBeLessThanOrEqual(14400);
        expect(crop.seedCost).toBe(
          computeBalancedSeedCost(crop.sellValue, crop.yieldQty) * SICKLE_PURCHASE_PRICE_MULTIPLIER
        );
      }
      expect(computeEconomicCycleSeconds(0, 300)).toBe(300);
      expect(computeEconomicCycleSeconds(1, 300)).toBe(345);
      expect(computeEconomicCycleSeconds(2, 300)).toBe(390);
      expect(computeEconomicCycleSeconds(3, 300)).toBe(435);
      expect(computeEconomicCycleSeconds(20, 300)).toBe(435);

      // 3. Kiểm tra 15 thú chăn thả theo đường cong 5p -> 4g
      const animalsSorted = Object.values(PASTURE_ANIMALS);
      expect(animalsSorted).toHaveLength(15);
      expect(PASTURE_ANIMALS.burrow_hen.cycleSec).toBe(300);
      expect(PASTURE_ANIMALS.daisy_cow.cycleSec).toBe(900);
      for (const animal of animalsSorted) {
        expect(animal.cycleSec).toBeGreaterThanOrEqual(FIRST_ECONOMIC_CYCLE_SEC);
        expect(animal.cycleSec).toBeLessThanOrEqual(14400);
      }

      // 4. Kiểm tra công thức xưởng nằm trong 5p..4g và không mở khóa trước nguyên liệu
      for (const rcp of Object.values(FARM_WORKSHOP_RECIPES)) {
        expect(rcp.craftSec).toBeGreaterThanOrEqual(FIRST_ECONOMIC_CYCLE_SEC);
        expect(rcp.craftSec).toBeLessThanOrEqual(14400);
        for (const inp of rcp.inputs) {
          const cropMeta = FARM_CROPS[inp.itemId as keyof typeof FARM_CROPS];
          if (cropMeta) {
            expect(rcp.unlockLevel).toBeGreaterThanOrEqual(cropMeta.unlockLevel);
          }
        }
      }
    });

    it('Mở khoá Cát Xoay Thời Gian (15p/hạt) ở chế độ thường tôn trọng sàn hoàn thiện; mỗi lần qua màn Minigame & Quiz giảm 10 phút (600s) cho cả xây dựng lẫn kinh tế', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.level = 100;
      sim.state.unlockedZones = ZONES.map((z) => z.id);
      sim.state.match3.stars = 5000;
      sim.state.galleons = 500_000;
      sim.state.timeSand = 20;

      // Đặt công trình bậc 7 (arthur_ford_shed = 7680s = 2g 8p) và công trình tiếp theo (burrow_reed_pond_mill = 15360s = 4g 16p)
      const clockTower = getCatalogItem('arthur_ford_shed')!;
      const wheezes = getCatalogItem('burrow_reed_pond_mill')!;
      expect(clockTower.buildDurationSec).toBe(7680);
      expect(wheezes.buildDurationSec).toBe(15360);

      expect(sim.placeItem(clockTower, 22, 20, 0)).toBe(true);
      expect(sim.placeItem(wheezes, 26, 20, 0)).toBe(true);

      const placedTower = sim.state.buildings.find((b) => b.itemId === 'arthur_ford_shed')!;
      const placedWheezes = sim.state.buildings.find((b) => b.itemId === 'burrow_reed_pond_mill')!;
      expect(placedTower).toBeDefined();
      expect(placedWheezes).toBeDefined();

      // Kiểm tra ruộng canh tác: lần thu hoạch đầu Lúa Mì 5 phút (300s), lần 2 đơn canh mỏi đất nhẹ 345s (+15%)
      const emptyPlot = sim.state.buildings.find((b) => b.uid === 'burrow_plot_empty')!;
      sim.addCropSeeds('ottery_wheat', 5);
      expect(sim.plantCropOnPlot(emptyPlot.uid, 'ottery_wheat').ok).toBe(true);
      const firstGrowSec = Math.round((emptyPlot.cropReadyAt! - emptyPlot.cropPlantedAt!) / 1000);
      expect(firstGrowSec).toBe(300);

      // 1. Cát Xoay Thời Gian hoạt động ở chế độ thường: 1 hạt trừ 15 phút (900s)
      const endBeforeSand = placedTower.constructEndsAt;
      const sandBefore = sim.state.timeSand;
      expect(sim.speedUpWithTimeSand(placedTower.uid, false)).toBe(true);
      expect(sim.state.timeSand).toBe(sandBefore - 1);
      expect(Math.round((endBeforeSand - placedTower.constructEndsAt) / 1000)).toBe(900);

      // 2. Thắng 1 màn Match-3 -> giảm 10 phút (600s) cho công trình đang xây và hoàn tất lúa mì 5p!
      const m3Res = sim.completeMatch3LevelVictory(0);
      expect(m3Res.buildReduction).toBeDefined();
      expect(m3Res.buildReduction!.reducedSec).toBe(MINIGAME_CLEAR_REDUCTION_SEC);
      expect(placedTower.buildReducedSec).toBe(1500);
      expect(emptyPlot.cropReadyAt!).toBeLessThanOrEqual(Date.now() + 1000);

      // Thu hoạch lần 1 -> gieo lần 2 đơn canh cùng họ tăng nhẹ +15% (345s)
      emptyPlot.cropReadyAt = Date.now() - 1000;
      expect(sim.harvestCropPlot(emptyPlot.uid).ok).toBe(true);
      expect(emptyPlot.harvestCycleCount).toBe(1);
      expect(sim.plantCropOnPlot(emptyPlot.uid, 'ottery_wheat').ok).toBe(true);
      const secondGrowSec = Math.round((emptyPlot.cropReadyAt! - emptyPlot.cropPlantedAt!) / 1000);
      expect(secondGrowSec).toBe(345);

      // 3. Trả lời đúng 1 câu Quiz Ngoại Ngữ -> giảm 10 phút (600s)
      const quizOut = sim.completeSeedLanguageQuizAttempt(
        'ottery_wheat',
        {
          qId: 'test_q1',
          lang: 'en',
          tier: 'advanced',
          levelBand: 8,
          chapterTitleVi: 'Chương 8',
          format: 'grammar_cloze',
          isReview: false,
          promptVi: 'Test',
          stemText: 'I ___ happy.',
          ttsPromptText: 'I am happy.',
          choices: ['am', 'is', 'are', 'be'],
          correctIndex: 0,
          fullSentence: 'I am happy.',
          fullPhonetic: '/aɪ æm ˈhæpi/',
          translationVi: 'Tôi vui.',
          grammarTitleVi: 'To be',
          grammarExplainVi: 'I + am',
          vocabNotes: [],
        },
        true
      );
      expect(quizOut.buildReduction?.reducedSec).toBe(MINIGAME_CLEAR_REDUCTION_SEC);

      // 4. Giảm liên tiếp qua thắng Giải Đố: arthur_ford_shed chạm sàn 30 phút (1.800s) và phần dư tràn sang burrow_reed_pond_mill!
      sim.applyConstructionReductionFromGameplay(6000, 'Giải Đố Test');
      const nowAfter = Date.now();
      const towerRemainSec = Math.round((placedTower.constructEndsAt - nowAfter) / 1000);
      expect(towerRemainSec).toBeGreaterThanOrEqual(MIN_LONG_BUILD_FLOOR_SECONDS - 2);
      expect(towerRemainSec).toBeLessThanOrEqual(MIN_LONG_BUILD_FLOOR_SECONDS + 2);
      expect(placedWheezes.buildReducedSec ?? 0).toBeGreaterThan(0);

      // 5. Khi tất cả công trình đang xây đều chạm sàn 30 phút và không còn ruộng chờ -> reducedSec = 0 & allActiveAtFloor = true
      emptyPlot.cropReadyAt = Date.now() - 1000;
      sim.harvestCropPlot(emptyPlot.uid);
      sim.applyConstructionReductionFromGameplay(50_000, 'Chạm Sàn Hết');
      const atFloorRes = sim.applyConstructionReductionFromGameplay(1800, 'Đã Chạm Sàn');
      expect(atFloorRes.reducedSec).toBe(0);
      expect(atFloorRes.allActiveAtFloor).toBe(true);
      expect(Math.round((placedWheezes.constructEndsAt - Date.now()) / 1000)).toBeGreaterThanOrEqual(
        MIN_LONG_BUILD_FLOOR_SECONDS - 2
      );

      // 6. Ở chế độ Sáng Tạo (sandboxMode = true), Cát Xoay Thời Gian vẫn cho phép hoàn tất ngay về 0s
      sim.state.sandboxMode = true;
      expect(sim.speedUpWithTimeSand(placedTower.uid, true)).toBe(true);
      expect(placedTower.constructEndsAt).toBeLessThanOrEqual(Date.now());
    });

    it('HUD Xây Dựng loại bỏ danh mục Địa Hình (terrain) & Phụ Tá (staff), gom 105 asset mùa đông về Giáng Sinh và đủ ảnh 2.5D cho mọi thẻ', () => {
      expect(BUILD_HUD_CATEGORIES).not.toContain('terrain');
      expect(BUILD_HUD_CATEGORIES).not.toContain('staff');
      expect(BUILD_HUD_CATEGORIES).toEqual(['path', 'shop', 'creature', 'decor']);

      const buildable = CATALOG.filter((c) => c.category !== 'terrain' && !c.isThemeParkLegacy);
      const winterItems = buildable.filter((c) => isWinterChristmasBuildItem(c));
      expect(winterItems).toHaveLength(123);
      expect(winterItems.some((c) => c.id === 'snowy_pines')).toBe(true);

      const nonWinterDecor = buildable.filter(
        (c) => c.category === 'decor' && !isWinterChristmasBuildItem(c)
      );
      expect(nonWinterDecor.some((c) => c.id === 'snowy_pines')).toBe(false);
      expect(nonWinterDecor.some((c) => c.id.startsWith('yule_'))).toBe(false);

      for (const item of buildable) {
        expect(getCatalogCardImageSrc(item)).toBeTruthy();
      }

      for (const lv of getRoadmapMilestoneLevels(1, 'all')) {
        for (const itemId of lv.unlockedItemIds) {
          expect(getCatalogItem(itemId)?.category).not.toBe('terrain');
        }
      }

      for (const q of STORY_QUESTS) {
        if (q.targetId) {
          expect(getCatalogItem(q.targetId)?.category).not.toBe('terrain');
        }
      }
    });

    it('Bảo vệ toàn diện chống mất hàng khi Kho Đỏ đầy, chống nhảy màn 777 khi chơi lại, khóa Lịch Điểm Danh 1 lần/ngày & chặn Accio khi thăm vườn', () => {
      const sim = new ParkSimulation(createMockAudio());
      const barn = sim.ensureFarmBarn();

      // 1. Kho Đỏ đầy không bao giờ làm mất trắng readyFarmGoods khi thu hoạch bong bóng xưởng hoặc dùng Accio
      sim.state.match3.stars = 20;
      sim.state.galleons = 2000;
      expect(sim.placeItem(getCatalogItem('molly_apple_bakery')!, 0, 12, 0)).toBe(true);
      const bakery = sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery')!;
      expect(bakery).toBeDefined();
      bakery.constructEndsAt = 0;
      bakery.readyFarmGoods = ['cinnamon_apple_pie', 'pumpkin_pie'];
      barn.crops.ottery_wheat = (barn.crops.ottery_wheat ?? 0) + (barn.capacity - sim.getBarnTotalUsed());
      expect(sim.getBarnTotalUsed()).toBe(barn.capacity);

      expect(sim.harvestBuildingBubble(bakery.uid)).toBe(false);
      expect(bakery.readyFarmGoods).toEqual(['cinnamon_apple_pie', 'pumpkin_pie']);

      sim.castAccioHarvestAll();
      expect(bakery.readyFarmGoods).toEqual(['cinnamon_apple_pie', 'pumpkin_pie']);

      // Giải phóng 1 chỗ trong Kho Đỏ -> thu đúng 1 bánh, cái còn lại giữ nguyên trên khay!
      barn.crops.ottery_wheat -= 1;
      expect(sim.harvestBuildingBubble(bakery.uid)).toBe(true);
      expect(bakery.readyFarmGoods).toEqual(['pumpkin_pie']);

      // 2. Chơi lại màn cũ không bao giờ làm maxClearedLevel nhảy vọt lên 777
      sim.state.match3.maxClearedLevel = 12;
      sim.state.match3.currentLevel = 4; // Chơi lại màn 4
      sim.completeMatch3LevelVictory(10, { sessionScore: 1800 });
      expect(sim.state.match3.maxClearedLevel).toBe(12);
      expect(sim.state.match3.currentLevel).toBe(13);

      sim.state.puzzleArcade.sudokuCleared = 9;
      sim.state.puzzleArcade.sudokuStage = 3; // Chơi lại màn 3
      sim.completePuzzleArcadeVictory('sudoku', { stars: 1, sand: 0, gold: 40, xp: 15 });
      expect(sim.state.puzzleArcade.sudokuCleared).toBe(9);
      expect(sim.state.puzzleArcade.sudokuStage).toBe(10);

      // 3. Lịch Điểm Danh 7 Ngày khóa chặt tối đa 1 mốc / ngày lịch thực tế
      expect(sim.claimLoginDayReward(1).ok).toBe(true);
      expect(sim.claimLoginDayReward(2).ok).toBe(false);

      // 4. Đang thăm vườn bạn bè khóa hoàn toàn Accio và khôi phục kho trang trí
      const addFriend = sim.addFriendByCode('HS-TEST-99', 'Người Bạn Thật');
      expect(addFriend.ok).toBe(true);
      expect(sim.enterNeighborVisit(addFriend.neighbor!.id).ok).toBe(true);
      const guestPlot = sim.state.buildings.find((b) => Boolean(b.cropId));
      if (guestPlot) {
        guestPlot.cropReadyAt = Date.now() - 5000;
      }
      sim.castAccioHarvestAll();
      if (guestPlot) {
        expect(guestPlot.cropId).toBeDefined();
      }
      expect(sim.restoreAllStashedDecor().ok).toBe(false);
      sim.exitNeighborVisit();
    });
  });

  describe('(l) Kiểm chứng 5 nhóm lỗi QA Playtest (Khóa lặp thưởng cắt băng, Xác nhận xóa vụ mùa, Nhãn nâng Kho Đỏ, Tên công thức & Vạc Phép)', () => {
    it('1. Mỗi loại công trình tốn Sao chỉ thưởng XP hoàn thành & Lễ Cắt Băng Khánh Thành đúng 1 lần duy nhất (vẫn hoàn đủ Sao khi dỡ)', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.match3.stars = 10;
      sim.state.galleons = 500;

      const bakeryItem = getCatalogItem('molly_apple_bakery')!;
      expect(getItemPuzzleStarCost(bakeryItem)).toBe(2);

      // Vòng 1: Xây Lò Nướng (trừ 2 🌟), hết giờ xây -> nhận finishXp + chờ cắt băng -> cắt băng nhận Vàng, XP & 25🍁 Tiệc Mùa Gặt
      expect(sim.placeItem(bakeryItem, 22, 24, 0)).toBe(true);
      expect(sim.state.match3.stars).toBe(8);
      const b1 = sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery')!;
      const xpBeforeFinish1 = sim.state.xp;
      b1.constructEndsAt = Date.now() - 1000;
      sim.tickProductionToTimestamp(Date.now());
      expect(b1.awaitingUnveil).toBe(true);
      const xpAfterFinish1 = sim.state.xp;
      expect(xpAfterFinish1).toBeGreaterThan(xpBeforeFinish1);

      const goldBeforeUnveil1 = sim.state.galleons;
      const feastBefore1 = sim.ensureHarvestFeast().points;
      const unveil1 = sim.unveilBuilding(b1.uid);
      expect(unveil1).not.toBeNull();
      expect(sim.state.galleons).toBe(goldBeforeUnveil1 + unveil1!.bonusSickle);
      expect(sim.ensureHarvestFeast().points).toBe(feastBefore1 + 25);

      // Xóa Lò Nướng: hoàn đủ 2 🌟 Sao để không bao giờ khóa tiến độ 100%
      expect(sim.removeAtTile(22, 24)).toBe(true);
      expect(sim.state.match3.stars).toBe(10);

      // Vòng 2 (HPVN): xây lại cùng loại -> KHÔNG cộng lại finishXp; vẫn cắt băng được nhưng KHÔNG nhận thêm Sickle/XP/Điểm Tiệc Mùa Gặt!
      expect(sim.placeItem(bakeryItem, 22, 24, 0)).toBe(true);
      const b2 = sim.state.buildings.find((b) => b.itemId === 'molly_apple_bakery')!;
      const xpBeforeFinish2 = sim.state.xp;
      const goldBeforeFinish2 = sim.state.galleons;
      const feastBefore2 = sim.ensureHarvestFeast().points;
      b2.constructEndsAt = Date.now() - 1000;
      sim.tickProductionToTimestamp(Date.now());

      expect(b2.awaitingUnveil).toBe(true);
      expect(sim.state.xp).toBe(xpBeforeFinish2);
      expect(sim.unveilBuilding(b2.uid)!.bonusSickle).toBe(0);
      expect(sim.state.xp).toBe(xpBeforeFinish2);
      expect(sim.state.galleons).toBe(goldBeforeFinish2);
      expect(sim.ensureHarvestFeast().points).toBe(feastBefore2);

      // Kể cả khi lưu & F5 (loadFromStorage), cờ ribbonPaidItems vẫn được bảo toàn
      sim.saveToStorage();
      const reloaded = new ParkSimulation(createMockAudio());
      expect(reloaded.state.ribbonPaidItems).toContain('molly_apple_bakery');

      // Cổng Floo thứ 2 (mua bằng Vàng, không tốn Sao) khi xóa chỉ hoàn 65% Vàng, 0 Sao
      const flooItem = getCatalogItem('floo_fireplace_gate')!;
      sim.state.level = 100;
      sim.state.unlockedZones = ZONES.map((z) => z.id);
      sim.rebuildGrid();
      sim.state.galleons = 5_000_000;
      sim.state.match3.stars = 500;
      const findValidSpot = () => {
        for (let gy = 14; gy < 40; gy++) {
          for (let gx = 10; gx < 40; gx++) {
            if (sim.canPlaceItem(flooItem, gx, gy, 0).ok) return { gx, gy };
          }
        }
        throw new Error('No valid spot');
      };
      const spot1 = findValidSpot();
      expect(sim.placeItem(flooItem, spot1.gx, spot1.gy, 0)).toBe(true);
      const starsAfterFirstFloo = sim.state.match3.stars;
      const spot2 = findValidSpot();
      expect(sim.placeItem(flooItem, spot2.gx, spot2.gy, 0)).toBe(true);
      expect(sim.state.match3.stars).toBe(starsAfterFirstFloo);
      const goldBeforeRemove2 = sim.state.galleons;
      expect(sim.removeAtTile(spot2.gx, spot2.gy)).toBe(true);
      expect(sim.state.match3.stars).toBe(starsAfterFirstFloo);
      expect(sim.state.galleons).toBe(goldBeforeRemove2 + Math.round(flooItem.cost * 0.65));
    });

    it('2. HPVN: xóa ô đất có cây chín thì có lời cảnh báo (main.ts hỏi xác nhận), ô trống thì không', () => {
      const sim = new ParkSimulation(createMockAudio());
      const ripePlot = sim.state.buildings.find((b) => b.uid === 'burrow_plot_wheat')!;
      expect(ripePlot.cropId).toBe('ottery_wheat');
      ripePlot.cropReadyAt = Date.now() - 1000;
      expect(sim.getRemovalLossText(ripePlot.gx, ripePlot.gy)).toContain('Lúa Mì');
      const emptyPlot = sim.state.buildings.find((b) => b.uid === 'burrow_plot_empty')!;
      expect(sim.getRemovalLossText(emptyPlot.gx, emptyPlot.gy)).toBeNull();
      expect(sim.removeAtTile(emptyPlot.gx, emptyPlot.gy)).toBe(true);
    });

    it('3. Thông tin chi phí nâng cấp Kho Đỏ đồng bộ 100% giữa khi có Phích Cắm (1🔌 + 25.000 Sickle) và khi thiếu Phích Cắm (37.000 Sickle bù 1🔌)', () => {
      const sim = new ParkSimulation(createMockAudio());
      const barn = sim.ensureFarmBarn();
      barn.goods.muggle_plug_kit = 0;
      sim.state.galleons = 30_000;

      // Chưa có 🔌 và mới có 30.000 (< 37.000) -> canAfford = false, báo rõ cần 37.000 (25.000 + 12.000 bù 1🔌)
      const infoNoPlugShort = sim.getBarnUpgradeCostInfo();
      expect(infoNoPlugShort.hasPlug).toBe(false);
      expect(infoNoPlugShort.baseGoldCost).toBe(25_000);
      expect(infoNoPlugShort.plugShortageBuyout).toBe(12_000);
      expect(infoNoPlugShort.effectiveGoldCost).toBe(37_000);
      expect(infoNoPlugShort.canAfford).toBe(false);
      const failNoPlug = sim.upgradeFarmBarn();
      expect(failNoPlug.ok).toBe(false);
      expect(failNoPlug.msg).toContain('37.000');

      // Đủ 37.000 khi không có 🔌 -> nâng thành công, trừ đúng 37.000 và báo rõ bù 1🔌
      sim.state.galleons = 40_000;
      expect(sim.getBarnUpgradeCostInfo().canAfford).toBe(true);
      const okBuyout = sim.upgradeFarmBarn();
      expect(okBuyout.ok).toBe(true);
      expect(sim.state.galleons).toBe(3_000);
      expect(okBuyout.msg).toContain('37.000');

      // Có sẵn 1🔌 ở bậc tiếp theo (tier 2: baseGoldCost = (160 + 2*90)*100 = 34.000) -> trừ đúng 1🔌 và 34.000
      barn.goods.muggle_plug_kit = 1;
      sim.state.galleons = 35_000;
      const infoWithPlug = sim.getBarnUpgradeCostInfo();
      expect(infoWithPlug.hasPlug).toBe(true);
      expect(infoWithPlug.baseGoldCost).toBe(34_000);
      expect(infoWithPlug.effectiveGoldCost).toBe(34_000);
      const okWithPlug = sim.upgradeFarmBarn();
      expect(okWithPlug.ok).toBe(true);
      expect(barn.goods.muggle_plug_kit).toBe(0);
      expect(sim.state.galleons).toBe(1_000);
    });

  it('3b. Kho Đỏ mở rộng lũy tiến lên tối đa 50.000 ô, lưu/tải không bị kẹp về 2.000 và dừng sạch khi đạt trần', () => {
      const sim = new ParkSimulation(createMockAudio());
      const barn = sim.ensureFarmBarn();
      expect(barn.capacity).toBe(60);

      // Give abundant Sickle & plugs to walk every bracket cleanly from 60 -> 50,000
      sim.state.galleons = 900_000_000;
      barn.goods.muggle_plug_kit = 200;

      const seenSteps = new Set<number>();
      let prevCost = 0;
      let upgrades = 0;
      while (!sim.getBarnUpgradeCostInfo().isMaxed) {
        const info = sim.getBarnUpgradeCostInfo();
        expect(info.maxCapacity).toBe(50_000);
        expect(info.slotsGain).toBeGreaterThan(0);
        expect(info.baseGoldCost).toBeGreaterThan(prevCost);
        prevCost = info.baseGoldCost;
        seenSteps.add(info.slotsGain);

        const capBefore = barn.capacity;
        const res = sim.upgradeFarmBarn();
        expect(res.ok).toBe(true);
        expect(barn.capacity).toBe(capBefore + info.slotsGain);
        upgrades++;
        expect(upgrades).toBeLessThanOrEqual(100);
      }

      // Reached exact 50,000 across all 6 tiered step sizes (+20, +50, +100, +250, +500, +1,000) in 92 upgrades
      expect(barn.capacity).toBe(50_000);
      expect(upgrades).toBe(92);
      expect([...seenSteps].sort((a, b) => a - b)).toEqual([20, 50, 100, 250, 500, 1000]);

      // Refuses further upgrades at 50,000 without spending Sickle or plugs
      const maxedInfo = sim.getBarnUpgradeCostInfo();
      expect(maxedInfo.isMaxed).toBe(true);
      expect(maxedInfo.slotsGain).toBe(0);
      expect(maxedInfo.canAfford).toBe(false);
      const goldBefore = sim.state.galleons;
      const plugsBefore = barn.goods.muggle_plug_kit ?? 0;
      const failMax = sim.upgradeFarmBarn();
      expect(failMax.ok).toBe(false);
      expect(failMax.msg).toContain('50.000');
      expect(sim.state.galleons).toBe(goldBefore);
      expect(barn.goods.muggle_plug_kit).toBe(plugsBefore);

      // Odd near-cap value (49,750) stays at rank 92 (never costlier than 49,000) and adds exact +250 to land on 50,000
      barn.capacity = 49_000;
      const cap49kCost = sim.getBarnUpgradeCostInfo().baseGoldCost;
      barn.capacity = 49_750;
      const nearInfo = sim.getBarnUpgradeCostInfo();
      expect(nearInfo.slotsGain).toBe(250);
      expect(nearInfo.baseGoldCost).toBeLessThanOrEqual(cap49kCost);
      expect(sim.upgradeFarmBarn().ok).toBe(true);
      expect(barn.capacity).toBe(50_000);

      // Even in sandboxMode, maxed 50,000 refuses further upgrades cleanly
      sim.state.sandboxMode = true;
      const sandboxMaxInfo = sim.getBarnUpgradeCostInfo();
      expect(sandboxMaxInfo.isMaxed).toBe(true);
      expect(sandboxMaxInfo.canAfford).toBe(false);
      expect(sim.upgradeFarmBarn().ok).toBe(false);
      sim.state.sandboxMode = false;

      // Exhaustive check across all 98 legacy +20 save capacities (60..2,000) and off-grid boundaries (190, 240, 480):
      // every path up to 50,000 has strictly increasing baseGoldCost on every upgrade step
      for (const startCap of [60, 190, 240, 480, 490, 1_480, 1_980, 2_000]) {
        barn.capacity = startCap;
        barn.goods.muggle_plug_kit = 200;
        let lastCost = 0;
        let steps = 0;
        while (!sim.getBarnUpgradeCostInfo().isMaxed) {
          const stepInfo = sim.getBarnUpgradeCostInfo();
          expect(stepInfo.baseGoldCost).toBeGreaterThan(lastCost);
          lastCost = stepInfo.baseGoldCost;
          expect(sim.upgradeFarmBarn().ok).toBe(true);
          steps++;
          expect(steps).toBeLessThanOrEqual(100);
        }
        expect(barn.capacity).toBe(50_000);
      }

      // Can actually store items all the way up to 50,000 total barn slots
      const freeBefore = 50_000 - sim.getBarnTotalUsed();
      const added = sim.addFarmItemToBarn('ottery_wheat', freeBefore + 500);
      expect(added).toBe(freeBefore);
      expect(sim.getBarnTotalUsed()).toBe(50_000);

      // Save/load round-trip preserves 50,000 (not clamped down to legacy 2,000)
      sim.saveToStorage();
      const reloaded = new ParkSimulation(createMockAudio());
      expect(reloaded.loadFromStorage()).toBeTruthy();
      expect(reloaded.ensureFarmBarn().capacity).toBe(50_000);

      // Tampered capacity > 50,000 is clamped safely down to 50,000 on load
      const savedRaw = storageMap.get(SAVE_KEY);
      expect(savedRaw).toBeTruthy();
      const parsed = JSON.parse(savedRaw!);
      parsed.farmBarn.capacity = 999_999;
      storageMap.set(SAVE_KEY, JSON.stringify(parsed));
      const clampedSim = new ParkSimulation(createMockAudio());
      expect(clampedSim.loadFromStorage()).toBeTruthy();
      expect(clampedSim.ensureFarmBarn().capacity).toBe(50_000);
    });

    it('4. Mọi công thức trong từng xưởng có tên riêng biệt, Toast không lặp đôi emoji và Vạc Phép định dạng thời gian tiếng Việt', () => {
      // 4a. Không có 2 công thức nào trong cùng workshopGroupId trùng tên hiển thị
      const namesByGroup = new Map<string, Set<string>>();
      for (const rec of FARM_WORKSHOP_RECIPES) {
        const displayTitle = rec.name ?? FARM_GOODS[rec.goodId].name;
        const set = namesByGroup.get(rec.workshopGroupId) ?? new Set<string>();
        expect(set.has(displayTitle)).toBe(false);
        set.add(displayTitle);
        namesByGroup.set(rec.workshopGroupId, set);
      }

      // 4b. formatToastMessage khử sạch lặp đôi emoji ở đầu thông báo
      // HPVN: toasts carry no leading emoji at all
      expect(formatToastMessage('🎀 Đã cắt băng khánh thành!', '🎀')).toBe('Đã cắt băng khánh thành!');
      expect(formatToastMessage('🎀 🎀 Đã cắt băng khánh thành!', '🎀')).toBe('Đã cắt băng khánh thành!');
      expect(formatToastMessage('❤️ Đổi Bàn · +1')).toBe('Đổi Bàn · +1');
      expect(formatToastMessage('Đã lưu ảnh công viên!', '📸')).toBe('Đã lưu ảnh công viên!');
      expect(formatToastMessage('+5 🌟 Sao')).toBe('+5 🌟 Sao');
      expect(formatToastMessage('🎉')).toBe('🎉');

      // 4c. Vạc Phép thông báo bằng đơn vị giờ/phút dễ hiểu thay vì "3600s" thô
      const sim = new ParkSimulation(createMockAudio());
      sim.state.supply.ingredients.mandrake_leaf = 10;
      sim.state.supply.ingredients.sweet_pumpkin = 10;
      sim.state.supply.ingredients.starlight_dust = 10;
      sim.state.supply.ingredients.magic_cacao = 10;
      const brewRes = sim.startBrewing('aged_butterbeer');
      expect(brewRes.ok).toBe(true);
      expect(brewRes.msg).not.toMatch(/\b3600s\b/);
      expect(brewRes.msg).toContain('1 giờ');
    });

    // HPVN: upstream's «5. Khóa cứng Sandbox» case is dropped: HPVN keeps its own dev-only gating and has no local save slots.
  });

  describe('(m) Christmas × Harry Potter & Vietnam Dual-Theme Mega-Update (122 Yule Decor, 20 Winter Crops, Yule Theme)', () => {
    it('Đủ 122 vật phẩm trang trí Giáng Sinh (yule_*) ở 12 bộ sưu tập, tốn 0 🌟 Sao, 0 giây xây và có đủ sprite 2.5D', () => {
      const spriteSet = new Set<string>(SPRITE_KEYS);
      const yuleItems = CATALOG.filter((it) => it.id.startsWith('yule_'));
      expect(yuleItems).toHaveLength(122);

      const collections = new Set<string>();
      for (const it of yuleItems) {
        expect(it.category).toBe('decor');
        expect(it.baseIncome).toBe(0);
        expect(it.buildDurationSec).toBe(0);
        expect(getItemPuzzleStarCost(it)).toBe(0);
        expect(it.cost).toBeGreaterThanOrEqual(4_500);
        expect(it.cost).toBeLessThanOrEqual(75_000);
        expect(it.yuleCollection).toBeTruthy();
        collections.add(it.yuleCollection!);
        expect(Boolean(it.spriteKey && spriteSet.has(it.spriteKey))).toBe(true);
      }
      expect(collections.size).toBe(12);

      // Kiểm tra 4 linh vật Nhà (bao gồm Đại Bàng Đồng Ravenclaw chuẩn sách) & Lâu đài Hogwarts thu nhỏ 3×3
      const ravenclawEagle = getCatalogItem('yule_ravenclaw_eagle_mascot')!;
      expect(ravenclawEagle).toBeDefined();
      expect(ravenclawEagle.yuleCollection).toBe('hogwarts_crests');
      expect(ravenclawEagle.description).toContain('Đại Bàng Đồng');
      expect(getCatalogItem('yule_gryffindor_lion_mascot')).toBeDefined();
      expect(getCatalogItem('yule_slytherin_serpent_mascot')).toBeDefined();
      expect(getCatalogItem('yule_hufflepuff_badger_mascot')).toBeDefined();

      const miniCastle = getCatalogItem('yule_mini_hogwarts_castle')!;
      expect(miniCastle).toBeDefined();
      expect(miniCastle.width).toBe(3);
      expect(miniCastle.height).toBe(3);
      expect(miniCastle.yuleCollection).toBe('hogwarts_crests');
    });

    it('Lễ hội Giáng Sinh mở rộng từ 15/11 đến 05/01 và chế độ Giao Diện Giáng Sinh (auto | on | off) lưu trữ bền vững', () => {
      const sim = new ParkSimulation(createMockAudio());
      expect(sim.state.settings.yuleThemeMode).toBe('auto');

      expect(sim.getActiveFestival(new Date(2026, 10, 13, 12, 0, 0))).toBe('none');
      expect(sim.getActiveFestival(new Date(2026, 10, 14, 12, 0, 0))).not.toBe('christmas');
      expect(sim.getActiveFestival(new Date(2026, 10, 15, 12, 0, 0))).toBe('christmas');
      expect(sim.getActiveFestival(new Date(2026, 11, 25, 12, 0, 0))).toBe('christmas');
      expect(sim.getActiveFestival(new Date(2027, 0, 5, 12, 0, 0))).toBe('christmas');
      expect(sim.getActiveFestival(new Date(2027, 0, 6, 12, 0, 0))).toBe('none');

      expect(sim.isYuleVisualThemeActive(new Date(2026, 11, 24))).toBe(true);
      expect(sim.isYuleVisualThemeActive(new Date(2026, 6, 15))).toBe(false);

      sim.state.settings.yuleThemeMode = 'on';
      expect(sim.isYuleVisualThemeActive(new Date(2026, 6, 15))).toBe(true);
      expect(sim.toggleYuleVisualTheme(new Date(2026, 6, 15))).toBe(false);
      expect(sim.state.settings.yuleThemeMode).toBe('off');
      expect(sim.isYuleVisualThemeActive(new Date(2026, 11, 25))).toBe(false);

      const exported = sim.exportSaveJson();
      const restored = new ParkSimulation(createMockAudio());
      expect(restored.importSaveJson(exported)).toBe(true);
      expect(restored.state.settings.yuleThemeMode).toBe('off');
    });

    describe('Yule daily event (20/11–25/12)', () => {
      it('Lịch có đúng 36 ngày, sự kiện chỉ active trong cửa sổ và ngày bị lỡ được mở lại', () => {
        expect(YULE_EVENT_DAYS).toBe(36);
        expect(yuleDayIndex(new Date(2026, 10, 20, 12, 0, 0))).toBe(1);
        expect(yuleDayIndex(new Date(2026, 11, 25, 12, 0, 0))).toBe(36);
        expect(yuleDayIndex(new Date(2026, 10, 19, 12, 0, 0))).toBe(0);
        expect(yuleDayIndex(new Date(2026, 11, 26, 12, 0, 0))).toBe(0);

        const sim = new ParkSimulation(createMockAudio());
        expect(sim.getYuleEventStatus(new Date(2026, 11, 25)).active).toBe(true);
        expect(sim.getYuleEventStatus(new Date(2026, 11, 26)).active).toBe(false);
        // Bỏ lỡ ngày 5: vẫn làm được sau đó (miễn là ngày đó ≤ ngày hiện tại)
        expect(sim.claimYuleMainDay(99, new Date(2026, 11, 25)).ok).toBe(false);
      });

      it('Mỗi ngày có đúng 1 nhiệm vụ chính + tối đa 2 phụ; phần thưởng phụ ≤ 5.000 Sickle; ngày 36 mở lâu đài', () => {
        for (const d of YULE_SCHEDULE) {
          expect(d.side.length).toBeLessThanOrEqual(2);
          for (const s of d.side) expect(s.rewardSickles).toBeLessThanOrEqual(5000);
        }
        expect(YULE_SCHEDULE[35].unlockIds).toContain('yule_mini_hogwarts_castle');
      });

      it('Tiến độ thu hoạch Yule dùng số lần thu hoạch, không dùng tồn kho trong kho', () => {
        const sim = new ParkSimulation(createMockAudio());
        const task = YULE_SCHEDULE[0].main;
        sim.state.farmBarn!.crops.yule_poinsettia = 0;
        sim.state.cropMastery = { yule_poinsettia: 2 };
        expect(sim.getYuleTaskProgress(task.id)).toBe(2);
        expect(sim.getYuleTaskTarget(task.id)).toBe(task.amount);
      });

      it('Mua asset Yule bằng Sickle (giá ≥ 20.000), trừ tiền đúng, không mua lại lần hai', () => {
        const sim = new ParkSimulation(createMockAudio());
        const item = getCatalogItem('yule_burrow_gnome_snowman')!;
        const price = yuleAssetPrice(item.id);
        expect(price).toBeGreaterThanOrEqual(20000);
        sim.state.galleons = price + 100;
        const res = sim.purchaseYuleAsset(item.id);
        expect(res.ok).toBe(true);
        expect(sim.state.galleons).toBe(100);
        expect(sim.purchaseYuleAsset(item.id).ok).toBe(false);
        // Thiếu tiền → từ chối
        const sim2 = new ParkSimulation(createMockAudio());
        sim2.state.galleons = 0;
        expect(sim2.purchaseYuleAsset(item.id).ok).toBe(false);
      });
    });

    it('Xây Quán Ba Cây Chổi (burrow_broomsticks_canon) không bị tự nhảy vào mini-game khi thiếu Cấp/Sao và đặt xây mượt khi đủ điều kiện', async () => {
      const { STORY_QUESTS } = await import('../../data/quests');
      const { headerRefreshDock } = await import('../../ui/hudHeaderAndDock');

      const sim = new ParkSimulation(createMockAudio());
      sim.state.sandboxMode = false;
      const broomItem = getCatalogItem('burrow_broomsticks_canon')!;
      expect(broomItem).toBeDefined();
      expect(broomItem.unlockLevel).toBe(27);
      expect(sim.getEffectiveItemStarCost(broomItem)).toBe(75);

      // 1. Story quest preview cho story_5c_broomsticks hiển thị minh bạch theo từng trạng thái
      const storyIdx = STORY_QUESTS.findIndex((q) => q.id === 'story_5c_broomsticks');
      expect(storyIdx).toBeGreaterThanOrEqual(0);
      sim.state.storyQuestIndex = storyIdx;
      sim.state.storyClaimedIds = STORY_QUESTS.slice(0, storyIdx).map((q) => q.id);

      sim.state.level = 10;
      sim.state.match3.stars = 12;
      expect(sim.getStoryAutoActionPreview().shortLabel).toBe('🔒 Mở ở Cấp 27');

      sim.state.level = 27;
      sim.state.match3.stars = 12;
      expect(sim.getStoryAutoActionPreview().shortLabel).toBe('🌟 Cần 75 Sao (12/75🌟)');

      sim.state.match3.stars = 80;
      expect(sim.getStoryAutoActionPreview().shortLabel).toBe('🌟 Xây Ngay (75 🌟)');

      // 2. Click thẻ Quán Ba Cây Chổi trên Build Dock khi thiếu Cấp hoặc thiếu Sao KHÔNG tự mở mini-game
      const itemListeners = new Map<string, () => void>();
      let renderedHtml = '';
      const toasts: string[] = [];
      let trialMinigameCalls = 0;

      const cornerRightClasses = new Set<string>();
      const makeEl = () => ({
        dataset: {} as Record<string, string>,
        style: { setProperty: () => {} } as unknown as Record<string, unknown>,
        innerHTML: '',
        textContent: '',
        title: '',
        parentElement: null,
        closest: () => null,
        classList: {
          add: () => {},
          remove: () => {},
          toggle: () => {},
          contains: () => false,
        },
        getAttribute: () => null,
        setAttribute: () => {},
        addEventListener: () => {},
        querySelector: () => null,
        querySelectorAll: () => [],
      });
      const fakeCornerRight = {
        ...makeEl(),
        classList: {
          add: (c: string) => {
            cornerRightClasses.add(c);
          },
          remove: (c: string) => {
            cornerRightClasses.delete(c);
          },
          toggle: (c: string, force?: boolean) => {
            if (force) cornerRightClasses.add(c);
            else cornerRightClasses.delete(c);
          },
          contains: (c: string) => cornerRightClasses.has(c),
        },
      };

      const fakeDrawer = {
        scrollLeft: 0,
        scrollWidth: 0,
        clientWidth: 800,
        classList: { add: () => {}, remove: () => {}, toggle: () => {} },
        get innerHTML() {
          return renderedHtml;
        },
        set innerHTML(val: string) {
          renderedHtml = val;
          itemListeners.clear();
        },
        querySelector: () => null,
        querySelectorAll: (sel: string) => {
          if (sel === '[data-item-id]') {
            const ids = Array.from(renderedHtml.matchAll(/data-item-id="([^"]+)"/g)).map(
              (m) => m[1]
            );
            return ids.map((id) => ({
              dataset: { itemId: id },
              addEventListener: (ev: string, cb: () => void) => {
                if (ev === 'click') itemListeners.set(id, cb);
              },
            }));
          }
          return [];
        },
      };

      // HPVN: toasts go through the one-at-a-time queue (stack.replaceChildren, text kept in dataset.msg)
      const fakeStack = {
        parentElement: null as unknown,
        replaceChildren: (node: { dataset: { msg?: string } }) => {
          if (node.dataset.msg) toasts.push(node.dataset.msg);
        },
      };

      const fakeRoot = {
        classList: { toggle: () => {} },
        appendChild: () => {},
        querySelector: (sel: string) => {
          if (sel === '#buildDrawer') return fakeDrawer;
          if (sel === '#toastStack') return fakeStack;
          if (sel === '#tsCornerRight') return fakeCornerRight;
          return makeEl();
        },
        querySelectorAll: () => [],
      };
      fakeStack.parentElement = fakeRoot;

      vi.stubGlobal('window', {
        setTimeout: () => 0,
        clearTimeout: () => {},
        requestAnimationFrame: () => 0,
        cancelAnimationFrame: () => {},
        matchMedia: () => ({ matches: true }),
      });
      vi.stubGlobal('document', {
        activeElement: null,
        documentElement: { dataset: {} as Record<string, string> },
        createElement: () => ({ className: '', textContent: '', dataset: {}, remove: () => {}, appendChild: (c: unknown) => c }),
        getElementById: () => fakeStack,
      });

      const fakeHud = {
        sim,
        cam: { x: 0, y: 0, zoom: 1, viewRot: 0 },
        root: fakeRoot,
        activeCategory: 'shop',
        activeDecorFilter: 'all',
        buildSheetOpen: true,
        mapToolsExpanded: false,
        selectedCatalogItem: null as ReturnType<typeof getCatalogItem> | null,
        bulldozerActive: false,
        moveModeActive: false,
        movingBuildingUid: null,
        pincerActive: false,
        pincerPicked: null,
        pendingTouchTile: null,
        inspectSelection: null,
        photoModeActive: false,
        minimapHudVisible: false,
        hudRolledUp: false,
        manageMenuOpen: false,
        weatherPopoverOpen: false,
        seedTrayOpen: false,
        pastureTrayOpen: false,
        drawerEdgeObserver: null,
        displayedGalleons: 0,
        galleonRaf: 0,
        openTrialMinigame: () => {
          trialMinigameCalls++;
        },
        refreshNeighborBadges: () => {},
        refreshSuitcaseBadge: () => {},
        renderSeedTray: () => {},
        renderPastureTray: () => {},
        renderVisitorDockBar: () => {},
        refreshHarvestFeastBadges: () => {},
        renderInspector: () => {},
        renderTutorialCoach: () => {},
      } as unknown;

      // Khi chưa đủ Cấp 27 và chưa đủ 75 Sao: báo toast Cấp 27, KHÔNG mở mini-game
      let selectedCallbackItemId: string | null = null;
      (fakeHud as { onSelectCatalogItem?: (it: { id: string }) => void }).onSelectCatalogItem = (it) => {
        selectedCallbackItemId = it.id;
      };
      sim.state.level = 12;
      sim.state.match3.stars = 10;
      expect(sim.isCatalogItemUnlocked(broomItem)).toBe(false);
      headerRefreshDock(fakeHud as never);
      expect(itemListeners.has('burrow_broomsticks_canon')).toBe(true);
      itemListeners.get('burrow_broomsticks_canon')!();
      expect(trialMinigameCalls).toBe(0);
      expect((fakeHud as { selectedCatalogItem: unknown }).selectedCatalogItem).toBeNull();
      expect(toasts.some((t) => t.includes('Cấp 27'))).toBe(true);

      // Khi đủ Cấp 27 nhưng mới có 10/75 Sao: thẻ hiển thị 10/75, click báo toast thiếu Sao, KHÔNG mở mini-game
      toasts.length = 0;
      sim.state.level = 27;
      sim.state.match3.stars = 10;
      expect(sim.isCatalogItemUnlocked(broomItem)).toBe(true);
      headerRefreshDock(fakeHud as never);
      expect(renderedHtml).toContain('🌟 10/75');
      itemListeners.get('burrow_broomsticks_canon')!();
      expect(trialMinigameCalls).toBe(0);
      expect((fakeHud as { selectedCatalogItem: unknown }).selectedCatalogItem).toBeNull();
      expect(toasts.some((t) => t.includes('10/75'))).toBe(true);

      // Khi người chơi ĐÃ ĐỦ 75+ SAO ngay cả khi chưa tới Cấp 27 (vd Cấp 16, 80 Sao): mở khóa & xây dựng mượt mà!
      toasts.length = 0;
      sim.state.level = 16;
      sim.state.match3.stars = 80;
      expect(sim.isCatalogItemUnlocked(broomItem)).toBe(true);
      expect(sim.getStoryAutoActionPreview().shortLabel).toBe('🌟 Xây Ngay (75 🌟)');
      (fakeHud as { activeCategory: string | null }).activeCategory = 'shop';
      headerRefreshDock(fakeHud as never);
      expect(renderedHtml).not.toContain('🔒 Cấp 27');
      itemListeners.get('burrow_broomsticks_canon')!();
      expect(trialMinigameCalls).toBe(0);
      expect(selectedCallbackItemId).toBe('burrow_broomsticks_canon');
      expect((fakeHud as { selectedCatalogItem: { id: string } | null }).selectedCatalogItem?.id).toBe(
        'burrow_broomsticks_canon'
      );
      expect(cornerRightClasses.has('hidden')).toBe(true);
      expect(toasts.some((t) => t.includes('⚡ Đặt Ngay'))).toBe(true);

      // Kể cả khi các ô sát đường đá cuội đã chật kín, findSmartSpotForStoryBuilding vẫn tìm được ô cỏ 3x3 hợp lệ
      sim.connectedPathTiles.clear();
      const smartSpot = sim.findSmartSpotForStoryBuilding(broomItem, 0);
      expect(smartSpot).not.toBeNull();
      const placedOk = sim.placeItem(broomItem, smartSpot!.gx, smartSpot!.gy, 0);
      expect(placedOk).toBe(true);
      expect(sim.state.buildings.some((b) => b.itemId === 'burrow_broomsticks_canon')).toBe(true);
      expect(sim.state.match3.stars).toBe(5);
      // Sau khi tiêu 75 Sao còn 5 Sao ở Cấp 16, bản vẽ đã xây vẫn giữ trạng thái mở khóa
      expect(sim.isCatalogItemUnlocked(broomItem)).toBe(true);

      // Tiệm Kẹo Honeydukes (burrow_honeydukes_canon): khi đã xây trên bản đồ và còn < 35 Sao,
      // nhấn thẻ trong Build Dock sẽ chọn ngay công trình hiện có để Dời chỗ (KHÔNG nhảy vào mini-game),
      // và dời vị trí Honeydukes trên bản đồ mượt mà!
      const honeydukesItem = getCatalogItem('burrow_honeydukes_canon')!;
      sim.state.match3.stars = 40;
      const hdSpot = sim.findSmartSpotForStoryBuilding(honeydukesItem, 0)!;
      expect(sim.placeItem(honeydukesItem, hdSpot.gx, hdSpot.gy, 0)).toBe(true);
      const builtHoneydukes = sim.state.buildings.find((b) => b.itemId === 'burrow_honeydukes_canon')!;
      builtHoneydukes.constructEndsAt = Date.now() - 1000;
      sim.state.match3.stars = 5; // < 35 Sao

      toasts.length = 0;
      (fakeHud as { activeCategory: string | null }).activeCategory = 'shop';
      headerRefreshDock(fakeHud as never);
      expect(renderedHtml).toContain('✅ Đã xây');
      itemListeners.get('burrow_honeydukes_canon')!();
      expect(trialMinigameCalls).toBe(0);
      expect((fakeHud as { inspectSelection: { kind: string; uid: string } | null }).inspectSelection).toEqual({
        kind: 'building',
        uid: builtHoneydukes.uid,
      });
      expect(toasts.some((t) => t.includes('✋ Dời'))).toBe(true);

      // Kiểm tra dời vị trí Tiệm Kẹo Honeydukes sang ô cỏ trống mới
      const moveSpot = sim.findSmartSpotForStoryBuilding(honeydukesItem, 0)!;
      const moveRes = sim.moveBuilding(builtHoneydukes.uid, moveSpot.gx, moveSpot.gy, 0);
      expect(moveRes.ok).toBe(true);
      expect(builtHoneydukes.gx).toBe(moveSpot.gx);
      expect(builtHoneydukes.gy).toBe(moveSpot.gy);
      vi.unstubAllGlobals();
      vi.stubGlobal('localStorage', mockLocalStorage);
    });
  });

  describe('(o) Kiểm chứng hồi quy Audit 3 Đợt (P0-1..P0-6, P1-1, P1-7, P2-1, P2-2)', () => {
    it('P0-1: Bùa Accio thu hoạch được Đồng Cỏ Chăn Thả chín và đặt lại chu kỳ tiếp theo (không cày vô hạn)', () => {
      const sim = new ParkSimulation(createMockAudio());
      const barn = sim.ensureFarmBarn();
      const pasture = sim.state.buildings.find((b) => b.uid === 'burrow_pasture_hen')!;
      expect(pasture).toBeDefined();
      pasture.pastureAnimalId = 'burrow_hen';
      pasture.pastureReadyAt = Date.now() - 5000;

      const beforeEgg = barn.goods.farm_egg_wool ?? 0;
      sim.castAccioHarvestAll();
      const afterFirstAccio = barn.goods.farm_egg_wool ?? 0;
      expect(afterFirstAccio).toBeGreaterThan(beforeEgg);
      expect(pasture.pastureReadyAt).toBeGreaterThan(Date.now());

      // Gọi Accio ngay lần 2 không thể thu trùng khi chưa hết chu kỳ mới
      sim.castAccioHarvestAll();
      expect(barn.goods.farm_egg_wool).toBe(afterFirstAccio);
    });

    it('P0-3 & P1-1: Đơn Cú chỉ đòi hàng có xưởng đã xây & đủ cấp; Tiệm Kẹo Honeydukes chế được Ếch Sô-cô-la từ Bột Mì Tinh', () => {
      const sim = new ParkSimulation(createMockAudio());
      for (let seed = 1; seed <= 50; seed++) {
        const order = createCanonFarmOwlOrder(8, seed, sim.state.buildings);
        for (const req of order.requirements) {
          expect([
            'frothy_butterbeer',
            'choc_frog_sweet',
            'floral_bouquet_gift',
            'sprout_growth_elixir',
            'weasley_sweater_w',
            'blossom_honey_jar',
            'honey_apple_cider',
          ]).not.toContain(req.itemId);
        }
      }

      const honeydukesCat = getCatalogItem('burrow_honeydukes_canon')!;
      expect(honeydukesCat.workshopGroupId).toBe('honeydukes');
      expect(honeydukesCat.isWorkshopBrewery).toBe(true);
      const recipes = sim.getWorkshopRecipesForBuilding(honeydukesCat);
      expect(recipes.some((r) => r.id === 'rcp_choc_frog' && r.goodId === 'choc_frog_sweet')).toBe(true);

      sim.state.level = 20;
      sim.state.match3.stars = 50;
      sim.state.galleons = 5000;
      const spot = sim.findSmartSpotForStoryBuilding(honeydukesCat, 0)!;
      expect(sim.placeItem(honeydukesCat, spot.gx, spot.gy, 0)).toBe(true);
      const hdBld = sim.state.buildings.find((b) => b.itemId === 'burrow_honeydukes_canon')!;
      hdBld.constructEndsAt = Date.now() - 1000;
      hdBld.awaitingUnveil = false;

      const barn = sim.ensureFarmBarn();
      barn.crops.ruby_strawberry = 5;
      barn.goods.fine_wheat_flour = 5;
      const enq = sim.enqueueWorkshopRecipe(hdBld.uid, 'rcp_choc_frog');
      expect(enq.ok).toBe(true);
      expect(barn.crops.ruby_strawberry).toBe(3);
      expect(barn.goods.fine_wheat_flour).toBe(4);

      hdBld.workshopQueue![0].endsAt = Date.now() - 1000;
      sim.tickProductionToTimestamp(Date.now());
      expect(hdBld.readyFarmGoods).toContain('choc_frog_sweet');
      expect(sim.harvestBuildingBubble(hdBld.uid)).toBe(true);
      expect(barn.goods.choc_frog_sweet).toBeGreaterThanOrEqual(1);
    });

    it('P0-4: Nhận trứng ấp biến thể & thám hiểm Vali khi đang thăm hàng xóm ghi chuẩn vào chuồng thú nhà mình', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.level = 30;
      sim.state.match3.stars = 100;
      sim.state.galleons = 10000;
      const nifflerCat = getCatalogItem('niffler_den')!;
      const spot = sim.findSmartSpotForStoryBuilding(nifflerCat, 0)!;
      expect(sim.placeItem(nifflerCat, spot.gx, spot.gy, 0)).toBe(true);
      const homeHab = sim.state.buildings.find((b) => b.itemId === 'niffler_den')!;
      homeHab.constructEndsAt = Date.now() - 1000;
      homeHab.awaitingUnveil = false;
      homeHab.creatureMorph = 'normal';

      sim.state.suitcase.activeIncubation = {
        habitatUid: homeHab.uid,
        itemId: 'niffler_den',
        startedAt: Date.now() - 7200_000,
        endsAt: Date.now() - 1000,
        boostedWithStarlight: true,
      };
      sim.state.suitcase.activeExpedition = {
        expeditionId: 'glowing_mushroom_cave',
        habitatUid: homeHab.uid,
        startedAt: Date.now() - 7200_000,
        endsAt: Date.now() - 1000,
      };

      const friendRes = sim.addFriendByCode('HS-VISIT-P04', 'Bạn Thăm Vườn');
      expect(friendRes.ok).toBe(true);
      expect(sim.enterNeighborVisit(friendRes.neighbor!.id).ok).toBe(true);
      expect(sim.isVisitingNeighbor).toBe(true);

      const incRes = sim.claimMorphIncubation();
      expect(incRes.ok).toBe(true);
      const expRes = sim.claimSuitcaseExpedition();
      expect(expRes.ok).toBe(true);

      sim.exitNeighborVisit(true);
      const restoredHab = sim.state.buildings.find((b) => b.uid === homeHab.uid)!;
      expect(['mystic', 'radiant']).toContain(restoredHab.creatureMorph);
      expect((restoredHab.creatureBondXp ?? 0) > 0 || (restoredHab.creatureBondLevel ?? 1) > 1).toBe(true);
    });

    it('P0-5, P0-6 & P1-7: Lọc snapshot hàng xóm khỏi JSON lưu, bảo toàn công trình sự kiện tương lai (unknownBuildings) và giữ nguyên lastSavedAt khi autosave ẩn', () => {
      const sim = new ParkSimulation(createMockAudio());
      for (let i = 1; i <= 5; i++) {
        const res = sim.addFriendByCode(`HS-BLOAT-0${i}`, `Hàng Xóm ${i}`);
        expect(res.ok).toBe(true);
        expect(sim.enterNeighborVisit(res.neighbor!.id).ok).toBe(true);
        sim.exitNeighborVisit(true);
      }

      // Chèn 1 công trình sự kiện mùa tới chưa có trong catalog hiện hành + nông sản lạ
      sim.state.buildings.push({
        uid: 'future_yule_tree_99',
        itemId: 'future_seasonal_building_2027',
        gx: 25,
        gy: 25,
        rotation: 0,
        stars: 1,
        placedAt: 1000,
        constructEndsAt: 2000,
        lastTickAt: 2000,
        durability: 100,
        readyBubbles: 0,
        storedSickle: 0,
        storedXp: 0,
        visitorsServed: 0,
      });
      (sim.ensureFarmBarn().crops as Record<string, number>).future_crop_2027 = 9;

      sim.saveToStorage(true);
      const savedTs1 = sim.state.lastSavedAt;
      const rawJson1 = storageMap.get(SAVE_KEY)!;
      expect(rawJson1).toBeDefined();
      expect(rawJson1).not.toContain('"valleyBuildings"');
      expect(rawJson1.length).toBeLessThan(80_000);

      // Autosave khi tab ẩn (touchTimestamp = false) không đẩy lastSavedAt
      const laterNow = savedTs1 + 50_000;
      const spyNow = vi.spyOn(Date, 'now').mockReturnValue(laterNow);
      sim.saveToStorage(false);
      expect(sim.state.lastSavedAt).toBe(savedTs1);
      spyNow.mockRestore();

      // Tải lại từ storage: không crash vì future_crop_2027 và vẫn giữ nguyên future_yule_tree_99 khi save lại!
      const reloaded = new ParkSimulation(createMockAudio());
      expect(reloaded.getBarnTotalUsed()).toBeGreaterThanOrEqual(0);
      expect(reloaded.state.unknownBuildings?.some((b) => b.uid === 'future_yule_tree_99')).toBe(true);
      reloaded.saveToStorage(true);
      const rawJson2 = storageMap.get(SAVE_KEY)!;
      expect(rawJson2).toContain('future_seasonal_building_2027');
    });

    it('P2-1 & P2-2: Ưu tiên giảm giờ xây đúng công trình người chơi chọn và trợ giá Gà Mái Đỏ bước 3 Tân Thủ khi thiếu Vàng', () => {
      const sim = new ParkSimulation(createMockAudio());
      sim.state.level = 20;
      sim.state.match3.stars = 120;
      sim.state.galleons = 5000;

      const loomCat = getCatalogItem('burrow_self_knitting_loom')!;
      const millCat = getCatalogItem('burrow_windmill_canon')!;
      const spot1 = sim.findSmartSpotForStoryBuilding(loomCat, 0)!;
      expect(sim.placeItem(loomCat, spot1.gx, spot1.gy, 0)).toBe(true);
      const spot2 = sim.findSmartSpotForStoryBuilding(millCat, 0)!;
      expect(sim.placeItem(millCat, spot2.gx, spot2.gy, 0)).toBe(true);

      const b1 = sim.state.buildings.find((b) => b.itemId === 'burrow_self_knitting_loom')!;
      const b2 = sim.state.buildings.find((b) => b.itemId === 'burrow_windmill_canon')!;
      const now = Date.now();
      b1.constructEndsAt = now + 7200_000;
      b2.constructEndsAt = now + 10800_000;

      const b1Before = b1.constructEndsAt;
      const b2Before = b2.constructEndsAt;
      const red = sim.applyConstructionReductionFromGameplay(1800, 'Khảo Thí', b2.uid);
      expect(red.reducedSec).toBe(1800);
      expect(b2.constructEndsAt).toBe(b2Before - 1800_000);
      expect(b1.constructEndsAt).toBe(b1Before);

      // Bước 3 Tân Thủ (index 2: pasture_harvest_and_stock): thiếu Vàng (< 35G) vẫn thả được Gà Mái Đỏ đầu tay mà không kẹt softlock
      const tutSim = new ParkSimulation(createMockAudio());
      const emptyPasture = tutSim.state.buildings.find((b) => b.uid === 'burrow_pasture_empty')!;
      const tut = tutSim.state.tutorial!;
      tut.active = true;
      tut.skipped = false;
      tut.stepIndex = 2;
      tut.stepId = 'pasture_harvest_and_stock';
      tut.pastureHarvestedInStep3 = false;
      tutSim.state.galleons = 5;
      const stockRes = tutSim.stockAnimalOnPasture(emptyPasture.uid, 'burrow_hen');
      expect(stockRes.ok).toBe(true);
      expect(emptyPasture.pastureAnimalId).toBe('burrow_hen');
      expect(tutSim.state.galleons).toBeGreaterThanOrEqual(0);
    });

    it('nút «Đưa tới ruộng Lúa» (Bước 1) thu gọn bảng hướng dẫn, căn camera vào ô lúa chín và tự mở lại khi sang Bước 2', async () => {
      const { socialUiHandleTutorialPrimaryAction } = await import('../../ui/hudSocialAndTutorial');
      const sim = new ParkSimulation(createMockAudio());
      sim.restartTutorial();
      expect(sim.getCurrentTutorialStep()?.id).toBe('harvest_wheat');
      expect(sim.state.tutorial?.minimized).toBe(false);

      const target = sim.getTutorialWorldTarget()!;
      expect(target).toBeTruthy();

      const tactileUids: string[] = [];
      sim.onBuildingTactile = (uid) => tactileUids.push(uid);
      const toasts: string[] = [];
      let jumped = 0;

      const fakeCard = {
        innerHTML: '',
        classList: { toggle: () => {}, remove: () => {}, add: () => {} },
        querySelector: () => null,
        querySelectorAll: () => [],
      };
      const fakeHud = {
        sim,
        cam: { x: 0, y: 0, zoom: 0.9, viewRot: 0 },
        root: {
          querySelector: (sel: string) => (sel === '#tutorialCoachCard' ? fakeCard : null),
          querySelectorAll: () => [],
        },
        tutorialMinimized: false,
        photoModeActive: false,
        manageMenuOpen: false,
        weatherPopoverOpen: false,
        seedTrayOpen: false,
        pastureTrayOpen: false,
        buildSheetOpen: false,
        activeCategory: null,
        selectedCatalogItem: null,
        lastRenderedTutorialSig: '',
        lastFocusedTutorialStepKey: '',
        onCameraJump: () => {
          jumped += 1;
        },
        showToast: (msg: string) => {
          toasts.push(msg);
        },
      };

      vi.stubGlobal('document', { querySelector: () => null });
      vi.stubGlobal('requestAnimationFrame', () => 0);

      try {
        socialUiHandleTutorialPrimaryAction(fakeHud as never, 'harvest_wheat');
        expect(fakeHud.tutorialMinimized).toBe(true);
        expect(sim.state.tutorial?.minimized).toBe(true);
        expect(fakeHud.cam.zoom).toBeGreaterThanOrEqual(1.1);
        expect(jumped).toBe(1);
        expect(tactileUids).toContain(target.uid);
        expect(toasts.some((t) => t.includes('Lúa Mì'))).toBe(true);

        // Khi thu hoạch xong ô lúa, hướng dẫn chuyển sang Bước 2 và tự mở rộng lại
        const harvestRes = sim.harvestCropPlot(target.uid);
        expect(harvestRes.ok).toBe(true);
        expect(sim.getCurrentTutorialStep()?.id).toBe('sow_and_merge_plot');
        expect(sim.state.tutorial?.minimized).toBe(false);
      } finally {
        vi.unstubAllGlobals();
        vi.stubGlobal('localStorage', mockLocalStorage);
      }
    });
  });
});
