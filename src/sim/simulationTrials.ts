// Tách tự động từ src/sim/simulation.ts (P0.2 — tách god file theo domain).
// Pattern delegation: hàm nhận `sim` để giữ nguyên state, không đổi hành vi gameplay.

import { computeExamStreakReductionSec, FARM_GOODS } from '../data/catalog';
import {
  getLevelInfo,
  getLevelTrialRequirement,
  getWinsRequiredForNextLevel,
  MAX_LEVEL,
} from '../data/levels';
import { HOUSES } from '../data/names';
import {
  getExtraMovesGoldCost,
  getMatch3LevelDef,
  HEART_REGEN_MS,
  isCandyHogwartsBossStage,
  isMilestoneBossStage,
  MATCH3_BOOSTERS,
  MAX_MATCH3_HEARTS,
  MAX_MATCH3_STAGE,
  MAX_MINIGAME_STAGE,
  REFILL_HEARTS_GOLD_COST,
  TOTAL_MINIGAME_STAGES,
} from '../data/match3Levels';
import {
  getMinigameToolSickleCost,
  MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE,
} from '../data/minigameToolPricing';
import {
  computeUnifiedMinigameSickleReward,
  MinigameStageRewardTier,
} from '../data/minigameRewardPricing';
import { MagicalAudio } from '../engine/audio';
import {
  BuildReductionResult,
  FarmGoodId,
  GameState,
  HouseName,
  LeaderboardGameId,
  LeaderboardRankChange,
  LeaderboardScope,
  LevelTrialRequirement,
  Match3BoosterId,
  MinigameLeaderboardState,
  MinigameTrialKind,
  PhoenixTalismanDailyUsageState,
  PuzzleArcadeMode,
} from '../types/game';
import { getLocalCalendarResetKey, getMinigameKindLabelVi } from './neighborSocial';
import {
  buildAllPersonalRecordsSummary,
  buildMinigameLeaderboard,
  ensureMinigameLeaderboardState,
  getAllCachedCloudLeaderboards,
  getPlayerHogwartsHouse,
  HOGWARTS_HOUSE_META,
  isScoredLeaderboardGame,
  LeaderboardStandingResult,
  normalizeScoredLeaderboardGame,
  PersonalDisciplineSummaryRow,
  recordMinigameSessionResult,
  rollSortingHatHouse,
  setPlayerHogwartsHouse,
  submitPlayerCloudLeaderboardEntry,
} from './minigameLeaderboard';
import { verifyProofOfPlayEnvelope, type ProofOfPlayEnvelope } from './proofOfPlay';
import { enqueueProofOfPlay } from '../hpvn/bridge';
import {
  applyMinigameFarmSpecialtyReward,
  MinigameFarmSpecialtyOutcome,
} from './minigameSynergy';
import { PuzzleRewardSpec } from './puzzleShared';
import {
  MAX_PHOENIX_TALISMANS,
  PHOENIX_FORGE_ELIGIBLE_GOODS,
  PHOENIX_FORGE_GOLD_COST,
} from './simulationData';
import type { ParkSimulation } from './simulation';

export function trialsGetDisciplineStageInfo(sim: ParkSimulation, kind: MinigameTrialKind): {
    currentStage: number;
    clearedStages: number;
    maxStage: number;
    isMaxed: boolean;
  } {
    const pa = sim.state.puzzleArcade;
    const m3 = sim.state.match3;
    let currentStage = 1;
    let clearedStages = 0;
    const maxStage = kind === 'match3' ? MAX_MATCH3_STAGE : MAX_MINIGAME_STAGE;
    if (kind === 'match3') {
      currentStage = Math.max(1, Math.min(MAX_MATCH3_STAGE, m3.currentLevel ?? 1));
      clearedStages = Math.max(
        0,
        Math.min(MAX_MATCH3_STAGE, m3.maxClearedLevel ?? Math.max(0, currentStage - 1))
      );
    } else if (kind === 'sudoku') {
      currentStage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, pa.sudokuStage ?? 1));
      clearedStages = Math.max(
        0,
        Math.min(MAX_MINIGAME_STAGE, pa.sudokuCleared ?? Math.max(0, currentStage - 1))
      );
    } else if (kind === 'caro') {
      currentStage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, pa.caroStage ?? 1));
      clearedStages = Math.max(
        0,
        Math.min(MAX_MINIGAME_STAGE, pa.caroCleared ?? Math.max(0, currentStage - 1))
      );
    } else if (kind === 'chess') {
      currentStage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, pa.chessStage ?? 1));
      clearedStages = Math.max(
        0,
        Math.min(MAX_MINIGAME_STAGE, pa.chessCleared ?? Math.max(0, currentStage - 1))
      );
    } else if (kind === 'jigsaw') {
      currentStage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, pa.jigsawStage ?? 1));
      clearedStages = Math.max(
        0,
        Math.min(MAX_MINIGAME_STAGE, pa.jigsawCleared ?? Math.max(0, currentStage - 1))
      );
    } else {
      currentStage = Math.max(1, Math.min(MAX_MINIGAME_STAGE, pa.blockStage ?? 1));
      clearedStages = Math.max(
        0,
        Math.min(MAX_MINIGAME_STAGE, pa.blockCleared ?? Math.max(0, currentStage - 1))
      );
    }
    return {
      currentStage,
      clearedStages,
      maxStage,
      isMaxed: clearedStages >= maxStage,
    };
}

export function trialsGetTotalTowerClearedStages(sim: ParkSimulation): { cleared: number; total: number } {
    const kinds: MinigameTrialKind[] = ['match3', 'caro', 'sudoku', 'chess', 'blocks', 'jigsaw'];
    let cleared = 0;
    for (const k of kinds) {
      cleared += trialsGetDisciplineStageInfo(sim, k).clearedStages;
    }
    return { cleared, total: TOTAL_MINIGAME_STAGES };
}

export function trialsGetWinsProgressForCurrentLevel(sim: ParkSimulation): { current: number; required: number } {
    if (sim.state.level >= MAX_LEVEL) {
      const reqMax = getWinsRequiredForNextLevel(MAX_LEVEL - 1);
      return { current: reqMax, required: reqMax };
    }
    const required = getWinsRequiredForNextLevel(sim.state.level);
    const current = Math.max(
      0,
      Math.min(required, Math.round(sim.state.puzzleLevelWinsProgress ?? 0))
    );
    return { current, required };
}

export function trialsGetRequiredLevelTrial(sim: ParkSimulation): LevelTrialRequirement | null {
    if (sim.state.level >= MAX_LEVEL) return null;
    const maxedKinds = new Set<MinigameTrialKind>();
    for (const k of ['match3', 'caro', 'sudoku', 'chess', 'blocks', 'jigsaw'] as const) {
      if (trialsGetDisciplineStageInfo(sim, k).isMaxed) {
        maxedKinds.add(k);
      }
    }
    return getLevelTrialRequirement(sim.state.level, maxedKinds);
}

const VALID_LAST_PLAYED_MINIGAMES: ReadonlySet<LeaderboardGameId> = new Set([
  'match3',
  'caro',
  'sudoku',
  'chess',
  'blocks',
  'jigsaw',
  'block_blast',
  'pvz',
  'bubble_shooter',
  'farm',
  'seedquiz',
]);

export function trialsGetLastPlayedMinigame(sim: ParkSimulation): LeaderboardGameId {
    const raw = sim.state.lastPlayedMinigame;
    if (raw && VALID_LAST_PLAYED_MINIGAMES.has(raw)) {
      return raw;
    }
    return 'match3';
}

export function trialsSetLastPlayedMinigame(
    sim: ParkSimulation,
    gameId: LeaderboardGameId
): LeaderboardGameId {
    const safe: LeaderboardGameId = VALID_LAST_PLAYED_MINIGAMES.has(gameId) ? gameId : 'match3';
    if (sim.state.lastPlayedMinigame !== safe) {
      sim.state.lastPlayedMinigame = safe;
      if (!sim.isHeadmasterPreview) {
        sim.saveToStorage();
      }
    }
    return safe;
}

export function trialsIsCurrentLevelTrialPassed(sim: ParkSimulation): boolean {
    return sim.state.level >= MAX_LEVEL || sim.state.sandboxMode || sim.isHeadmasterPreview;
}

export function trialsIsWaitingOnLevelTrial(sim: ParkSimulation): boolean {
    return false;
}

export function trialsAdvanceMasterPuzzleLevel(sim: ParkSimulation, 
    modeOrKind: MinigameTrialKind,
    countWinProgress = true
  ): {
    leveledUp: boolean;
    newLevel: number;
    wasFeatured: boolean;
  } {
    const req = trialsGetRequiredLevelTrial(sim);
    const wasFeatured = Boolean(
      countWinProgress &&
        req &&
        req.kind === modeOrKind &&
        !sim.state.sandboxMode &&
        !sim.isHeadmasterPreview
    );

    sim.state.stats.minigamesWon = (sim.state.stats.minigamesWon ?? 0) + 1;
    sim.recordQuestProgress('win_minigame', modeOrKind, 1);

    if (!countWinProgress || sim.state.level >= MAX_LEVEL || sim.isHeadmasterPreview) {
      return { leveledUp: false, newLevel: sim.state.level, wasFeatured };
    }

    let wins = Math.max(0, Math.round(sim.state.puzzleLevelWinsProgress ?? 0)) + 1;
    let leveledUp = false;
    while (sim.state.level < MAX_LEVEL) {
      const reqWins = getWinsRequiredForNextLevel(sim.state.level);
      if (wins < reqWins) break;
      wins -= reqWins;
      sim.state.level += 1;
      sim.state.levelUpTrialCompletedLevel = sim.state.level;
      const info = getLevelInfo(sim.state.level);
      sim.state.galleons += info.rewardSickle;
      sim.state.timeSand += info.rewardTimeSand;
      sim.recordQuestProgress('reach_level', undefined, sim.state.level);
      leveledUp = true;
    }
    sim.state.puzzleLevelWinsProgress = sim.state.level >= MAX_LEVEL ? 0 : wins;
    if (leveledUp) {
      sim.syncValleyVillagers();
      sim.onLevelUp?.(sim.state.level);
    }

    return { leveledUp, newLevel: sim.state.level, wasFeatured };
}

export function trialsTryAdvancePendingLevels(sim: ParkSimulation, _silentGateToast = false): boolean {
    return false;
}

export function trialsTickMatch3Hearts(sim: ParkSimulation, now = Date.now()): void {
    const m3 = sim.state.match3;
    if (!m3) return;
    if (m3.hearts >= MAX_MATCH3_HEARTS) {
      m3.hearts = MAX_MATCH3_HEARTS;
      m3.nextHeartAt = 0;
      return;
    }
    if (!m3.nextHeartAt || m3.nextHeartAt <= 0) {
      m3.nextHeartAt = now + HEART_REGEN_MS;
      return;
    }
    while (m3.hearts < MAX_MATCH3_HEARTS && now >= m3.nextHeartAt) {
      m3.hearts += 1;
      if (m3.hearts >= MAX_MATCH3_HEARTS) {
        m3.nextHeartAt = 0;
      } else {
        m3.nextHeartAt += HEART_REGEN_MS;
      }
    }
}

export function trialsCanStartMatch3Level(sim: ParkSimulation): { ok: boolean; msg?: string } {
    trialsTickMatch3Hearts(sim, Date.now());
    if (sim.state.sandboxMode || sim.state.match3.hearts > 0) {
      return { ok: true };
    }
    const leftSec = Math.max(1, Math.ceil((sim.state.match3.nextHeartAt - Date.now()) / 1000));
    const mins = Math.floor(leftSec / 60);
    const secs = String(leftSec % 60).padStart(2, '0');
    return {
      ok: false,
      msg: `Đã hết ❤️ Tim! Tự hồi 1 Tim sau ${mins}:${secs}, hoặc dùng ${REFILL_HEARTS_GOLD_COST} Sickle / Bia Bơ để hồi đầy ngay!`,
    };
}

export function trialsLoseMatch3Heart(sim: ParkSimulation): void {
    if (sim.state.sandboxMode) return;
    const m3 = sim.state.match3;
    const now = Date.now();
    trialsTickMatch3Hearts(sim, now);
    if (m3.hearts > 0) {
      m3.hearts -= 1;
      if (m3.hearts < MAX_MATCH3_HEARTS && !m3.nextHeartAt) {
        m3.nextHeartAt = now + HEART_REGEN_MS;
      }
    }
    m3.winStreak = 0;
    sim.state.examWinStreak = 0;
    sim.saveToStorage();
    sim.onUiChange?.();
}

export function trialsRefillMatch3Hearts(sim: ParkSimulation): { ok: boolean; msg: string } {
    trialsTickMatch3Hearts(sim, Date.now());
    const m3 = sim.state.match3;
    if (m3.hearts >= MAX_MATCH3_HEARTS) {
      return { ok: false, msg: 'Tim của bạn đang đầy 5/5 ❤️ rồi!' };
    }
    // Check if player has Aged Butterbeer in stock first (free heart refill!)
    if ((sim.state.supply.goods.aged_butterbeer ?? 0) >= 1) {
      return sim.useCraftedGood('aged_butterbeer');
    }
    if (!sim.state.sandboxMode && sim.exchangeInFlight) {
      return { ok: false, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
    }
    if (!sim.state.sandboxMode && sim.state.galleons < REFILL_HEARTS_GOLD_COST) {
      return {
        ok: false,
        msg: `Cần ${REFILL_HEARTS_GOLD_COST} Sickle (hoặc 1 Thùng Bia Bơ Ủ Tuyết) để hồi đầy 5 ❤️ Tim!`,
      };
    }
    if (!sim.state.sandboxMode) {
      sim.state.galleons -= REFILL_HEARTS_GOLD_COST;
    }
    m3.hearts = MAX_MATCH3_HEARTS;
    m3.nextHeartAt = 0;
    sim.audio.playSpell();
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg: '❤️ Đã hồi đầy 5/5 Tim Phép Thuật — Sẵn sàng chinh phục tháp!' };
}

export function trialsBuyMatch3ExtraMoves(
    sim: ParkSimulation,
    levelOverride?: number,
    stagePurchasesMade = 0
  ): { ok: boolean; msg: string; cost: number } {
    const lv = levelOverride ?? sim.state.match3.currentLevel;
    const boughtCount = Math.max(0, Math.floor(Number.isFinite(stagePurchasesMade) ? stagePurchasesMade : 0));
    const cost = getExtraMovesGoldCost(lv, boughtCount);
    if (!sim.state.sandboxMode && boughtCount >= MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE) {
      return {
        ok: false,
        cost,
        msg: `Màn này đã mua tối đa ${MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE}/${MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE} lượt +5 Lượt Đi!`,
      };
    }
    if (!sim.state.sandboxMode && sim.exchangeInFlight && cost > 0) {
      return { ok: false, cost, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
    }
    if (!sim.state.sandboxMode && sim.state.galleons < cost) {
      return {
        ok: false,
        cost,
        msg: `Cần ${cost.toLocaleString('vi-VN')} Sickle từ Điền Trang để mua thêm +5 Lượt Đi!`,
      };
    }
    if (!sim.state.sandboxMode) {
      sim.state.galleons -= cost;
    }
    sim.audio.playSpell();
    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      cost,
      msg: `🪄 Đã cộng thêm +5 Lượt Đi (-${cost.toLocaleString('vi-VN')} Sickle) & giữ vững Chuỗi Thắng!`,
    };
}

export function trialsSpendOrBuyMatch3Booster(
    sim: ParkSimulation,
    boosterId: Match3BoosterId,
    stagePurchasesMade = 0
  ): { ok: boolean; msg: string; purchasedWithGold?: boolean; cost?: number } {
    const def = MATCH3_BOOSTERS.find((b) => b.id === boosterId);
    if (!def) return { ok: false, msg: 'Bùa không hợp lệ.' };

    const curQty = sim.state.match3.boosters[boosterId] ?? 0;
    if (sim.state.sandboxMode) {
      return { ok: true, purchasedWithGold: false, cost: 0, msg: `Đã kích hoạt ${def.name}!` };
    }
    if (curQty > 0) {
      sim.state.match3.boosters[boosterId] = curQty - 1;
      sim.saveToStorage();
      sim.onUiChange?.();
      return { ok: true, purchasedWithGold: false, cost: 0, msg: `Đã dùng 1 ${def.emoji} ${def.name}!` };
    }
    const boughtCount = Math.max(0, Math.floor(Number.isFinite(stagePurchasesMade) ? stagePurchasesMade : 0));
    if (boughtCount >= MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE) {
      return {
        ok: false,
        purchasedWithGold: false,
        cost: 0,
        msg: `Màn này đã mua tối đa ${MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE}/${MINIGAME_TOOL_MAX_PURCHASES_PER_STAGE} lượt ${def.name}!`,
      };
    }
    const cost = getMinigameToolSickleCost(boughtCount);
    if (sim.exchangeInFlight && cost > 0) {
      return { ok: false, purchasedWithGold: false, cost, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
    }
    if (sim.state.galleons < cost) {
      return {
        ok: false,
        purchasedWithGold: false,
        cost,
        msg: `Hết ${def.shortLabel} — Cần ${cost.toLocaleString('vi-VN')} Sickle từ Công Viên để mua & dùng ngay!`,
      };
    }
    sim.state.galleons -= cost;
    sim.saveToStorage();
    sim.onUiChange?.();
    return {
      ok: true,
      purchasedWithGold: true,
      cost,
      msg: `Đã mua & kích hoạt ${def.emoji} ${def.name} (-${cost.toLocaleString('vi-VN')} Sickle)!`,
    };
}

export function trialsEnsureMinigameLeaderboard(sim: ParkSimulation): MinigameLeaderboardState {
    sim.ensureNeighborSocial();
    return ensureMinigameLeaderboardState(sim.state);
}

export function trialsGetPlayerHouse(sim: ParkSimulation): HouseName {
    trialsEnsureMinigameLeaderboard(sim);
    return getPlayerHogwartsHouse(sim.state);
}

// HPVN: a member's house is the HPVN house; the farm follows it and refuses any change
export function trialsLockPlayerHouse(sim: ParkSimulation, house: HouseName): HouseName {
    trialsEnsureMinigameLeaderboard(sim);
    sim.lockedHouse = setPlayerHogwartsHouse(sim.state, house);
    return sim.lockedHouse;
}

export function trialsSetPlayerHouse(sim: ParkSimulation, house: HouseName, activeGameId?: LeaderboardGameId): HouseName {
    if (sim.lockedHouse) return sim.lockedHouse;
    trialsEnsureMinigameLeaderboard(sim);
    const chosen = setPlayerHogwartsHouse(sim.state, house);
    const meta = HOGWARTS_HOUSE_META[chosen];
    sim.audio.playSpell();
    sim.onToast?.(
      `${meta.mascotEmoji} Đã gia nhập ${meta.vnTitle} (${chosen}) — Đồng Hồ Cát ${meta.gemNameVi}!`,
      meta.mascotEmoji
    );
    sim.saveToStorage();
    sim.onUiChange?.();
    if (activeGameId && isScoredLeaderboardGame(activeGameId)) {
      void submitPlayerCloudLeaderboardEntry(sim.state, activeGameId);
    }
    return chosen;
}

export function trialsRollPlayerSortingHat(sim: ParkSimulation, activeGameId?: LeaderboardGameId): HouseName {
    if (sim.lockedHouse) return sim.lockedHouse;
    trialsEnsureMinigameLeaderboard(sim);
    const chosen = rollSortingHatHouse(sim.state);
    const meta = HOGWARTS_HOUSE_META[chosen];
    sim.audio.playLevelUp();
    sim.onToast?.(
      `🎩 Chiếc Nón Phân Loại hô vang: "${chosen.toUpperCase()} — ${meta.vnTitle}!" ${meta.quoteVi}`,
      '🎩'
    );
    sim.saveToStorage();
    sim.onUiChange?.();
    if (activeGameId && isScoredLeaderboardGame(activeGameId)) {
      void submitPlayerCloudLeaderboardEntry(sim.state, activeGameId);
    }
    return chosen;
}

export function trialsGetMinigameLeaderboard(sim: ParkSimulation, 
    gameId: LeaderboardGameId,
    scope: Exclude<LeaderboardScope, 'personal'> = 'valley',
    houseFilter: 'all' | HouseName = 'all'
  ): LeaderboardStandingResult {
    sim.ensureNeighborSocial();
    const scoredGameId = normalizeScoredLeaderboardGame(gameId);
    return buildMinigameLeaderboard(
      sim.state,
      scoredGameId,
      scope,
      undefined,
      houseFilter
    );
}

export function trialsGetPlayerMinigameRank(sim: ParkSimulation, 
    gameId: LeaderboardGameId,
    scope: Exclude<LeaderboardScope, 'personal'> = 'valley'
  ): number {
    return trialsGetMinigameLeaderboard(sim, gameId, scope).playerRank;
}

export function trialsGetAllPersonalLeaderboardSummaries(sim: ParkSimulation): PersonalDisciplineSummaryRow[] {
    sim.ensureNeighborSocial();
    return buildAllPersonalRecordsSummary(sim.state, getAllCachedCloudLeaderboards());
}

export type MinigamePlayDisciplineId =
  | 'match3'
  | 'caro'
  | 'sudoku'
  | 'chess'
  | 'blocks'
  | 'jigsaw'
  | 'block_blast'
  | 'pvz'
  | 'bubble_shooter'
  | 'farm';

/** Ghi nhận 1 ván minigame hoàn tất (thắng hoặc thua tự nhiên) hoặc 1 mốc Nông Trại để máy chủ HPVN xét mốc tối thiểu 5 ván/mốc thưởng Liên Minh. */
export function trialsRecordMinigamePlay(
  sim: ParkSimulation,
  kind: MinigamePlayDisciplineId,
  saveNow = false,
  alreadyIncrementedCleared = false
): number {
  const map = (sim.state.minigamePlays ??= {});
  if (sim.state.sandboxMode || sim.state.sandboxTainted) {
    return Math.max(0, Math.floor(map[kind] ?? 0));
  }
  let prev = typeof map[kind] === 'number' && Number.isFinite(map[kind])
    ? Math.max(0, Math.floor(map[kind]!))
    : -1;
  if (prev < 0) {
    const m3 = sim.state.match3;
    const pa = sim.state.puzzleArcade;
    const clearedNow =
      kind === 'match3'
        ? Math.max(0, Math.floor(m3?.levelsWon ?? m3?.maxClearedLevel ?? 0))
        : kind === 'caro'
          ? Math.max(0, Math.floor(pa?.caroCleared ?? 0))
          : kind === 'sudoku'
            ? Math.max(0, Math.floor(pa?.sudokuCleared ?? 0))
            : kind === 'chess'
              ? Math.max(0, Math.floor(pa?.chessCleared ?? 0))
              : kind === 'blocks'
                ? Math.max(0, Math.floor(pa?.blockCleared ?? 0))
                : kind === 'block_blast' || kind === 'pvz' || kind === 'bubble_shooter'
                  ? Math.max(
                      0,
                      Math.floor(
                        sim.state.bonusArcade?.[kind]?.winsCount ??
                          sim.state.bonusArcade?.[kind]?.clearedStages ??
                          0
                      )
                    )
                  : kind === 'farm'
                    ? Math.max(0, Math.floor(sim.state.farmScore?.clearedMilestones ?? 0))
                    : Math.max(0, Math.floor(pa?.jigsawCleared ?? 0));
    prev = Math.max(0, clearedNow - (alreadyIncrementedCleared ? 1 : 0));
  }
  const next = prev + 1;
  map[kind] = next;
  if (saveNow) {
    sim.saveToStorage();
  }
  return next;
}

export function trialsCompleteMatch3LevelVictory(sim: ParkSimulation, 
    bonusCoinsFromMoves = 0,
    sessionMetrics?: {
      sessionScore?: number;
      proofOfPlay?: ProofOfPlayEnvelope;
      completedStage?: number;
      skipCompetitiveScore?: boolean;
    }
  ): {
    starsEarned: number;
    goldEarned: number;
    xpEarned: number;
    sandEarned: number;
    boosterReward?: Match3BoosterId;
    nextLevel: number;
    featuredBonusApplied: boolean;
    newMasterLevel: number;
    isMasterReplay?: boolean;
    buildReduction?: BuildReductionResult;
    leaderboardRankUp?: LeaderboardRankChange;
    specialtyReward?: MinigameFarmSpecialtyOutcome;
  } {
    const prevLbRank = trialsGetPlayerMinigameRank(sim, 'match3', 'valley');
    sim.state.lastPlayedMinigame = 'match3';
    const m3 = sim.state.match3;
    const pa = sim.state.puzzleArcade;
    const playedStage = Math.max(1, Math.min(MAX_MATCH3_STAGE, m3.currentLevel ?? 1));
    if (
      typeof sessionMetrics?.completedStage === 'number' &&
      Number.isFinite(sessionMetrics.completedStage) &&
      Math.round(sessionMetrics.completedStage) !== playedStage
    ) {
      return {
        starsEarned: 0,
        goldEarned: 0,
        xpEarned: 0,
        sandEarned: 0,
        nextLevel: playedStage,
        featuredBonusApplied: false,
        newMasterLevel: sim.state.level,
        isMasterReplay: true,
      };
    }
    const prevCleared = Math.max(
      0,
      Math.min(MAX_MATCH3_STAGE, m3.maxClearedLevel ?? Math.max(0, playedStage - 1))
    );
    const isFirstClear = prevCleared < MAX_MATCH3_STAGE && playedStage > prevCleared;

    const def = getMatch3LevelDef(playedStage);
    const isBossStage = Boolean(isCandyHogwartsBossStage(playedStage) || def.difficulty === 'boss');
    const reqBefore = trialsGetRequiredLevelTrial(sim);
    const featuredKind =
      reqBefore?.kind ??
      getLevelTrialRequirement(MAX_LEVEL + (pa.featuredWinsCount ?? 0))?.kind ??
      'match3';
    const suppressCompetitive = Boolean(
      sessionMetrics?.skipCompetitiveScore ||
        sim.state.sandboxMode ||
        sim.state.sandboxTainted
    );
    const featuredBonusApplied = Boolean(
      isFirstClear &&
        featuredKind === 'match3' &&
        !suppressCompetitive &&
        !sim.isHeadmasterPreview
    );

    let starsEarned = 0;
    let sandEarned = 0;
    let goldEarned = 0;
    let xpEarned = 0;
    let boosterReward: Match3BoosterId | undefined;
    const match3RewardTier: MinigameStageRewardTier =
      playedStage === 777 || playedStage === MAX_MATCH3_STAGE
        ? 'finale'
        : isBossStage
          ? 'boss'
          : def.difficulty === 'hard'
            ? 'hard'
            : 'normal';
    const match3PerfRatio = Math.min(0.2, Math.max(0, Math.round(bonusCoinsFromMoves)) / 200);

    if (isFirstClear) {
      let featuredBonusStars = 0;
      if (featuredBonusApplied) {
        pa.featuredWinsCount = (pa.featuredWinsCount ?? 0) + 1;
        if ((sim.state.featuredStarClaimedLevel ?? 0) < sim.state.level) {
          featuredBonusStars += 1;
          sim.state.featuredStarClaimedLevel = sim.state.level;
        }
        if (pa.featuredWinsCount % 5 === 0) {
          featuredBonusStars += 1;
        }
      }
      starsEarned = def.starReward + featuredBonusStars;
      sandEarned = Math.max(def.bonusSandReward, isBossStage ? 1 : 0) + (featuredBonusApplied ? 1 : 0);
      goldEarned = computeUnifiedMinigameSickleReward({
        gameId: 'match3',
        stage: playedStage,
        isFirstClear: true,
        tier: match3RewardTier,
        winStreak: m3.winStreak ?? 0,
        featuredBonusApplied,
        performanceRatio: match3PerfRatio,
      }).totalSickle;
      xpEarned = def.xpReward;
      boosterReward = def.bonusBoosterReward ?? (isBossStage ? 'reparo_hammer' : undefined);

      m3.maxClearedLevel = Math.min(MAX_MATCH3_STAGE, Math.max(prevCleared, playedStage));
      m3.currentLevel = Math.min(MAX_MATCH3_STAGE, m3.maxClearedLevel + 1);
      m3.stars += starsEarned;
      m3.totalStarsEarned += starsEarned;
      if (boosterReward) {
        m3.boosters[boosterReward] = (m3.boosters[boosterReward] ?? 0) + 1;
      }
    } else {
      m3.maxClearedLevel = Math.min(MAX_MATCH3_STAGE, Math.max(prevCleared, playedStage));
      m3.currentLevel = Math.min(MAX_MATCH3_STAGE, m3.maxClearedLevel + 1);
      if (prevCleared >= MAX_MATCH3_STAGE && playedStage === MAX_MATCH3_STAGE) {
        starsEarned = 1;
        m3.stars += 1;
        m3.totalStarsEarned += 1;
      }
      goldEarned = computeUnifiedMinigameSickleReward({
        gameId: 'match3',
        stage: playedStage,
        isFirstClear: false,
        tier: match3RewardTier,
      }).totalSickle;
      xpEarned = Math.max(1, Math.min(4, Math.round(def.xpReward * 0.35)));
    }
    m3.activeSession = null;

    m3.levelsWon += 1;
    m3.winStreak += 1;
    const examStreak = (sim.state.examWinStreak ?? 0) + 1;
    sim.state.examWinStreak = examStreak;
    const streakInfo = computeExamStreakReductionSec(examStreak);
    if (streakInfo.dewPhialAwarded > 0) {
      sim.state.morningDewPhials = Math.min(99, (sim.state.morningDewPhials ?? 0) + streakInfo.dewPhialAwarded);
      sim.onToast?.(
        `🧪 Chuỗi thắng Khảo Thí ×${examStreak} (${streakInfo.multiplierLabel}): Nhận +${streakInfo.dewPhialAwarded} Bình Sương Mai (-15p có chọn lọc)!`,
        '🧪'
      );
    }

    sim.state.galleons += goldEarned;
    sim.state.finance.harvestRevenue += goldEarned;
    sim.state.timeSand += sandEarned;

    const lvRes = trialsAdvanceMasterPuzzleLevel(sim, 'match3', isFirstClear);
    sim.addXp(xpEarned, { countTowardLevel: false });
    sim.addHarvestFeastPoints(isFirstClear ? (isBossStage ? 40 : 28) : 14);
    sim.recordQuestProgress('cast_spells', undefined, 3);
    if (!suppressCompetitive) {
      sim.recordWeeklyDerbyProgress('minigame_win', 1);
    }
    sim.checkAndToastAchievements?.();
    if (isFirstClear && (isBossStage || playedStage === MAX_MATCH3_STAGE)) {
      sim.launchFireworksShow(playedStage === MAX_MATCH3_STAGE ? 18 : 10);
    }

    const rawReduceSec = streakInfo.rawReduceSec;
    const buildReduction = sim.applyConstructionReductionFromGameplay(
      rawReduceSec,
      'Bùa Gặt Honeydukes'
    );
    const specialtyReward = applyMinigameFarmSpecialtyReward(sim, 'match3', {
      isFirstClear,
      isBossOrFeatured: isBossStage || featuredBonusApplied,
    });

    const sessionPts = Math.max(
      1200 + playedStage * 95 + Math.max(0, Math.round(bonusCoinsFromMoves)) * 12,
      Math.round(sessionMetrics?.sessionScore ?? 0)
    );
    const leaderboardRankUp = suppressCompetitive
      ? undefined
      : recordMinigameSessionResult(sim.state, 'match3', {
          previousClearedStage: prevCleared,
          clearedStage: m3.maxClearedLevel,
          sessionScore: sessionPts,
          efficiency: sessionPts,
          streak: m3.winStreak,
          previousRankOverride: prevLbRank,
        });

    sim.audio.playLevelUp();
    if (starsEarned > 0) sim.onRewardFly?.('stars', starsEarned);
    if (goldEarned > 0) sim.onRewardFly?.('galleons', goldEarned);
    if (sandEarned > 0) sim.onRewardFly?.('sand', sandEarned);
    sim.advanceTutorialStep('earn_magic_star');
    if (!suppressCompetitive) {
      trialsRecordMinigamePlay(sim, 'match3', false, true);
      if (
        sessionMetrics?.proofOfPlay &&
        typeof enqueueProofOfPlay === 'function' &&
        verifyProofOfPlayEnvelope(sessionMetrics.proofOfPlay, { expectedGameId: 'match3' }).ok
      ) {
        enqueueProofOfPlay(sessionMetrics.proofOfPlay);
      }
    }
    sim.saveToStorage();
    if (!suppressCompetitive) {
      void submitPlayerCloudLeaderboardEntry(sim.state, 'match3');
    }
    sim.onUiChange?.();

    return {
      starsEarned,
      goldEarned,
      xpEarned,
      sandEarned,
      boosterReward,
      nextLevel: m3.currentLevel,
      featuredBonusApplied,
      newMasterLevel: lvRes.newLevel,
      isMasterReplay: !isFirstClear,
      buildReduction,
      leaderboardRankUp,
      specialtyReward,
    };
}

export function trialsSpendPuzzleHelperGold(sim: ParkSimulation, goldCost: number): { ok: boolean; msg: string } {
    const cost = Math.max(0, Math.round(goldCost));
    if (sim.state.sandboxMode || cost === 0) {
      return { ok: true, msg: 'Đã kích hoạt trợ giúp phép thuật!' };
    }
    if (sim.exchangeInFlight) {
      return { ok: false, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
    }
    if (sim.state.galleons < cost) {
      return {
        ok: false,
        msg: `Cần ${cost.toLocaleString('vi-VN')} Sickle từ Trang Trại (Đơn Hàng Cú & Thu Hoạch) để dùng thêm trợ giúp!`,
      };
    }
    sim.state.galleons -= cost;
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg: `Đã dùng ${cost} Sickle kích hoạt trợ giúp phép thuật!` };
}

export const PHOENIX_TALISMAN_DISCIPLINES: readonly MinigameTrialKind[] = [
  'match3',
  'sudoku',
  'caro',
  'chess',
  'blocks',
  'jigsaw',
];
export const MAX_DAILY_PHOENIX_TALISMANS = PHOENIX_TALISMAN_DISCIPLINES.length; // 6 lần/ngày (1 lần/môn)

function ensurePhoenixTalismanDailyState(
  state: GameState,
  nowMs?: number
): PhoenixTalismanDailyUsageState {
  const todayKey = getLocalCalendarResetKey(nowMs);
  if (state.phoenixTalismanDaily && state.phoenixTalismanDaily.dayKey > todayKey) {
    if (!state.phoenixTalismanDaily.usedByGame) {
      state.phoenixTalismanDaily.usedByGame = {};
    }
    return state.phoenixTalismanDaily;
  }
  if (!state.phoenixTalismanDaily || state.phoenixTalismanDaily.dayKey !== todayKey) {
    state.phoenixTalismanDaily = {
      dayKey: todayKey,
      usedByGame: {},
    };
  } else if (!state.phoenixTalismanDaily.usedByGame) {
    state.phoenixTalismanDaily.usedByGame = {};
  }
  return state.phoenixTalismanDaily;
}

export function trialsGetPhoenixTalismanDailyStatus(
  sim: ParkSimulation,
  nowMs?: number
): {
  dayKey: string;
  usedCount: number;
  maxDaily: number;
  remainingToday: number;
  usedByGame: Partial<Record<MinigameTrialKind, boolean>>;
} {
  const daily = ensurePhoenixTalismanDailyState(sim.state, nowMs);
  let usedCount = 0;
  for (const kind of PHOENIX_TALISMAN_DISCIPLINES) {
    if (daily.usedByGame[kind] === true) {
      usedCount += 1;
    }
  }
  return {
    dayKey: daily.dayKey,
    usedCount,
    maxDaily: MAX_DAILY_PHOENIX_TALISMANS,
    remainingToday: Math.max(0, MAX_DAILY_PHOENIX_TALISMANS - usedCount),
    usedByGame: { ...daily.usedByGame },
  };
}

export function trialsIsPhoenixTalismanUsedToday(
  sim: ParkSimulation,
  kind: MinigameTrialKind,
  nowMs?: number
): boolean {
  const daily = ensurePhoenixTalismanDailyState(sim.state, nowMs);
  return daily.usedByGame[kind] === true;
}

export function trialsCanUsePhoenixTalismanInGame(
  sim: ParkSimulation,
  kind: MinigameTrialKind,
  nowMs?: number
): {
  ok: boolean;
  usedTodayInGame: boolean;
  usedCountToday: number;
  maxDaily: number;
  msg: string;
} {
  const status = trialsGetPhoenixTalismanDailyStatus(sim, nowMs);
  if (status.usedByGame[kind] === true) {
    const meta = getMinigameKindLabelVi(kind);
    return {
      ok: false,
      usedTodayInGame: true,
      usedCountToday: status.usedCount,
      maxDaily: status.maxDaily,
      msg: `Hôm nay bạn đã dùng 🔥 Bùa Phượng Hoàng ở môn ${meta.nameVi} rồi (giới hạn 1 lần/môn/ngày • đã dùng ${status.usedCount}/${status.maxDaily} môn hôm nay, mở lại sau 00:00)!`,
    };
  }
  if (status.usedCount >= status.maxDaily) {
    return {
      ok: false,
      usedTodayInGame: true,
      usedCountToday: status.usedCount,
      maxDaily: status.maxDaily,
      msg: `Hôm nay bạn đã dùng hết ${status.maxDaily}/${status.maxDaily} lượt 🔥 Bùa Phượng Hoàng trên cả ${status.maxDaily} môn khảo thí! Hẹn mở lại sau 00:00.`,
    };
  }
  if (!sim.state.sandboxMode && trialsGetPhoenixTalismanCount(sim) <= 0) {
    return {
      ok: false,
      usedTodayInGame: false,
      usedCountToday: status.usedCount,
      maxDaily: status.maxDaily,
      msg: 'Chưa có 🔥 Bùa Phượng Hoàng — hãy niệm đúng 8 câu Thần Chú Đa Ngữ, giao Đơn Cú hoặc rèn tại Kho Nông Sản!',
    };
  }
  return {
    ok: true,
    usedTodayInGame: false,
    usedCountToday: status.usedCount,
    maxDaily: status.maxDaily,
    msg: '',
  };
}

export function trialsGetPhoenixTalismanCount(sim: ParkSimulation): number {
    return Math.max(
      0,
      Math.min(MAX_PHOENIX_TALISMANS, Math.floor(sim.state.phoenixTalismans ?? 0))
    );
}

export function trialsGrantPhoenixTalisman(sim: ParkSimulation, qty = 1): number {
    const cur = trialsGetPhoenixTalismanCount(sim);
    const next = Math.max(cur, Math.min(MAX_PHOENIX_TALISMANS, cur + Math.max(0, Math.floor(qty))));
    const added = next - cur;
    sim.state.phoenixTalismans = next;
    return added;
}

export function trialsConsumePhoenixTalisman(
  sim: ParkSimulation,
  kind?: MinigameTrialKind,
  nowMs?: number
): { ok: boolean; msg: string } {
    if (kind) {
      const gate = trialsCanUsePhoenixTalismanInGame(sim, kind, nowMs);
      if (!gate.ok) {
        return { ok: false, msg: gate.msg };
      }
    } else if (!sim.state.sandboxMode && trialsGetPhoenixTalismanCount(sim) <= 0) {
      return {
        ok: false,
        msg: 'Chưa có 🔥 Bùa Phượng Hoàng — hãy niệm đúng 8 câu Thần Chú Đa Ngữ, giao Đơn Cú hoặc rèn tại Kho Nông Sản!',
      };
    }

    if (!sim.state.sandboxMode) {
      const cur = trialsGetPhoenixTalismanCount(sim);
      sim.state.phoenixTalismans = Math.max(0, cur - 1);
    }
    if (kind) {
      const daily = ensurePhoenixTalismanDailyState(sim.state, nowMs);
      daily.usedByGame[kind] = true;
    }
    if (typeof sim.audio.playTalismanBlast === 'function') {
      sim.audio.playTalismanBlast();
    } else {
      sim.audio.playSpell();
    }
    sim.saveToStorage();
    sim.onUiChange?.();
    const afterStatus = trialsGetPhoenixTalismanDailyStatus(sim, nowMs);
    return {
      ok: true,
      msg: kind
        ? `🔥 Đã kích hoạt Bùa Phượng Hoàng (${afterStatus.usedCount}/${afterStatus.maxDaily} môn hôm nay)!`
        : '🔥 Đã kích hoạt Bùa Trợ Chiến Phượng Hoàng!',
    };
}

export function trialsRefundPhoenixTalismanAttempt(
  sim: ParkSimulation,
  kind: MinigameTrialKind,
  nowMs?: number
): void {
  const daily = ensurePhoenixTalismanDailyState(sim.state, nowMs);
  delete daily.usedByGame[kind];
  if (!sim.state.sandboxMode) {
    trialsGrantPhoenixTalisman(sim, 1);
  }
  sim.saveToStorage();
  sim.onUiChange?.();
}

export function trialsGetCraftablePhoenixBarnGood(sim: ParkSimulation): FarmGoodId | null {
    for (const gid of PHOENIX_FORGE_ELIGIBLE_GOODS) {
      if (sim.getFarmItemCount(gid) >= 1) return gid;
    }
    return null;
}

export function trialsCraftPhoenixTalismanFromBarn(sim: ParkSimulation): { ok: boolean; msg: string } {
    const cur = trialsGetPhoenixTalismanCount(sim);
    if (cur >= MAX_PHOENIX_TALISMANS) {
      return {
        ok: false,
        msg: `Túi Bùa Phượng Hoàng đã đầy tối đa (${MAX_PHOENIX_TALISMANS}/${MAX_PHOENIX_TALISMANS} Bùa)!`,
      };
    }
    const gid = trialsGetCraftablePhoenixBarnGood(sim);
    if (!sim.state.sandboxMode) {
      if (!gid) {
        return {
          ok: false,
          msg: 'Cần ít nhất 1 thành phẩm Xưởng (Bánh Táo, Bánh Bí Ngô, Mật Ong, Bia Bơ...) trong Kho Nông Sản để rèn Bùa Phượng Hoàng!',
        };
      }
      if (sim.exchangeInFlight) {
        return { ok: false, msg: 'Đang giao dịch Gringotts — vui lòng chờ hoàn tất!' };
      }
      if (sim.state.galleons < PHOENIX_FORGE_GOLD_COST) {
        return {
          ok: false,
          msg: `Cần ${PHOENIX_FORGE_GOLD_COST} Sickle + 1 thành phẩm Xưởng để rèn 1 🔥 Bùa Phượng Hoàng!`,
        };
      }
      sim.consumeFarmItemFromBarn(gid, 1);
      sim.state.galleons -= PHOENIX_FORGE_GOLD_COST;
      sim.state.finance.constructionSpent += PHOENIX_FORGE_GOLD_COST;
    }

    const usedMeta = gid ? FARM_GOODS[gid] : null;
    trialsGrantPhoenixTalisman(sim, 1);
    sim.addXp(18);
    sim.audio.playLevelUp();
    const msg = usedMeta
      ? `🔥 Đã rèn +1 Bùa Trợ Chiến Phượng Hoàng từ 1 ${usedMeta.emoji} ${usedMeta.name} & ${PHOENIX_FORGE_GOLD_COST} Sickle (Đang có: ${trialsGetPhoenixTalismanCount(sim)}/${MAX_PHOENIX_TALISMANS})!`
      : `🔥 Đã rèn +1 Bùa Trợ Chiến Phượng Hoàng (Đang có: ${trialsGetPhoenixTalismanCount(sim)}/${MAX_PHOENIX_TALISMANS})!`;
    sim.onToast?.(msg, '🔥');
    sim.saveToStorage();
    sim.onUiChange?.();
    return { ok: true, msg };
}

export function trialsCompletePuzzleArcadeVictory(sim: ParkSimulation, 
    mode: PuzzleArcadeMode,
    reward: PuzzleRewardSpec,
    sessionMetrics?: {
      sessionScore?: number;
      efficiency?: number;
      proofOfPlay?: ProofOfPlayEnvelope;
      completedStage?: number;
      skipPlayCount?: boolean;
      skipCompetitiveScore?: boolean;
    }
  ): {
    starsEarned: number;
    sandEarned: number;
    goldEarned: number;
    xpEarned: number;
    newlyRestoredPainting: boolean;
    nextStage: number;
    featuredBonusApplied: boolean;
    newMasterLevel: number;
    isMasterReplay?: boolean;
    buildReduction?: BuildReductionResult;
    leaderboardRankUp?: LeaderboardRankChange;
    specialtyReward?: MinigameFarmSpecialtyOutcome;
  } {
    const isScoredMode = isScoredLeaderboardGame(mode);
    sim.state.lastPlayedMinigame = mode;
    const prevLbRank = isScoredMode ? trialsGetPlayerMinigameRank(sim, mode, 'valley') : 0;
    const pa = sim.state.puzzleArcade;
    const m3 = sim.state.match3;

    const infoBefore = trialsGetDisciplineStageInfo(sim, mode);
    const playedStage = infoBefore.currentStage;
    if (
      typeof sessionMetrics?.completedStage === 'number' &&
      Number.isFinite(sessionMetrics.completedStage) &&
      Math.round(sessionMetrics.completedStage) !== playedStage
    ) {
      return {
        starsEarned: 0,
        sandEarned: 0,
        goldEarned: 0,
        xpEarned: 0,
        newlyRestoredPainting: false,
        nextStage: playedStage,
        featuredBonusApplied: false,
        newMasterLevel: sim.state.level,
        isMasterReplay: true,
      };
    }
    const prevCleared = infoBefore.clearedStages;
    const isFirstClear = prevCleared < MAX_MINIGAME_STAGE && playedStage > prevCleared;

    const reqBefore = trialsGetRequiredLevelTrial(sim);
    const featuredKind =
      reqBefore?.kind ??
      getLevelTrialRequirement(MAX_LEVEL + (pa.featuredWinsCount ?? 0))?.kind ??
      'match3';
    const suppressCompetitive = Boolean(
      sessionMetrics?.skipCompetitiveScore ||
        sim.state.sandboxMode ||
        sim.state.sandboxTainted
    );
    const featuredBonusApplied = Boolean(
      isFirstClear &&
        featuredKind === mode &&
        !suppressCompetitive &&
        !sim.isHeadmasterPreview
    );

    let starsEarned = 0;
    let sandEarned = 0;
    let goldEarned = 0;
    let extraSickleBonus = 0;
    let xpEarned = 0;

    const safeRewardXp = Number.isFinite(reward.xp) ? Math.max(0, Math.round(reward.xp)) : 0;
    const puzzleRewardTier: MinigameStageRewardTier =
      playedStage === 777 || playedStage === MAX_MINIGAME_STAGE
        ? 'finale'
        : reward.isMasterpiece || isMilestoneBossStage(playedStage) || playedStage % 10 === 0
          ? 'boss'
          : 'normal';
    const puzzlePerfRatio =
      isFirstClear && typeof sessionMetrics?.efficiency === 'number' && Number.isFinite(sessionMetrics.efficiency)
        ? Math.min(0.2, Math.max(0, sessionMetrics.efficiency / 1000) * 0.15)
        : 0;

    if (isFirstClear) {
      const baseStars = Math.max(1, Math.round(reward.stars));
      let featuredBonusStars = 0;
      if (featuredBonusApplied) {
        pa.featuredWinsCount = (pa.featuredWinsCount ?? 0) + 1;
        if ((sim.state.featuredStarClaimedLevel ?? 0) < sim.state.level) {
          featuredBonusStars += 1;
          sim.state.featuredStarClaimedLevel = sim.state.level;
        }
        if (pa.featuredWinsCount % 5 === 0) {
          featuredBonusStars += 1;
        }
      }
      starsEarned = baseStars + featuredBonusStars;
      sandEarned = Math.max(0, Math.round(reward.sand)) + (featuredBonusApplied ? 1 : 0);
      const unified = computeUnifiedMinigameSickleReward({
        gameId: mode,
        stage: playedStage,
        isFirstClear: true,
        tier: puzzleRewardTier,
        winStreak: m3.winStreak ?? 0,
        featuredBonusApplied,
        performanceRatio: puzzlePerfRatio,
      });
      goldEarned = unified.totalSickle;
      extraSickleBonus = unified.specialtySickleBonus;
      xpEarned = Math.min(10, safeRewardXp);

      m3.stars += starsEarned;
      m3.totalStarsEarned += starsEarned;
    } else {
      if (prevCleared >= MAX_MINIGAME_STAGE && playedStage === MAX_MINIGAME_STAGE) {
        starsEarned = 1;
        m3.stars += 1;
        m3.totalStarsEarned += 1;
      }
      const unified = computeUnifiedMinigameSickleReward({
        gameId: mode,
        stage: playedStage,
        isFirstClear: false,
        tier: puzzleRewardTier,
      });
      goldEarned = unified.totalSickle;
      extraSickleBonus = unified.specialtySickleBonus;
      xpEarned = Math.max(1, Math.min(4, Math.round(safeRewardXp * 0.35)));
    }

    m3.winStreak = (m3.winStreak ?? 0) + 1;
    const examStreak = (sim.state.examWinStreak ?? 0) + 1;
    sim.state.examWinStreak = examStreak;
    const streakInfo = computeExamStreakReductionSec(examStreak);
    if (streakInfo.dewPhialAwarded > 0) {
      sim.state.morningDewPhials = Math.min(99, (sim.state.morningDewPhials ?? 0) + streakInfo.dewPhialAwarded);
      sim.onToast?.(
        `🧪 Chuỗi thắng Khảo Thí ×${examStreak} (${streakInfo.multiplierLabel}): Nhận +${streakInfo.dewPhialAwarded} Bình Sương Mai (-15p có chọn lọc)!`,
        '🧪'
      );
    }

    sim.state.timeSand += sandEarned;
    sim.state.galleons += goldEarned;
    sim.state.finance.harvestRevenue += goldEarned;

    pa.activeMode = mode;
    pa.totalPuzzlesSolved += 1;

    const newCleared = Math.min(MAX_MINIGAME_STAGE, Math.max(prevCleared, playedStage));
    const nextStage = Math.min(MAX_MINIGAME_STAGE, newCleared + 1);

    if (mode === 'sudoku') {
      pa.sudokuStage = nextStage;
      pa.sudokuCleared = newCleared;
      pa.sudokuSession = null;
    } else if (mode === 'caro') {
      pa.caroStage = nextStage;
      pa.caroCleared = newCleared;
      pa.caroSession = null;
      pa.minesSession = null;
    } else if (mode === 'chess') {
      pa.chessStage = nextStage;
      pa.chessCleared = newCleared;
      pa.chessSession = null;
      pa.fishingSession = null;
    } else if (mode === 'jigsaw') {
      pa.jigsawStage = nextStage;
      pa.jigsawCleared = newCleared;
      pa.jigsawSession = null;
    } else {
      pa.blockStage = nextStage;
      pa.blockCleared = newCleared;
      pa.onetSession = null;
    }

    let newlyRestoredPainting = false;
    if (isFirstClear && reward.paintingId && !pa.restoredPaintings.includes(reward.paintingId)) {
      pa.restoredPaintings.push(reward.paintingId);
      newlyRestoredPainting = true;
    }

    const lvRes = trialsAdvanceMasterPuzzleLevel(sim, mode, isFirstClear);
    sim.addXp(xpEarned, { countTowardLevel: false });
    sim.addHarvestFeastPoints(isFirstClear ? (playedStage % 25 === 0 ? 40 : 28) : 14);
    sim.recordQuestProgress('cast_spells', undefined, 2);
    if (!suppressCompetitive) {
      sim.recordWeeklyDerbyProgress('minigame_win', 1);
    }
    sim.checkAndToastAchievements?.();
    if (isFirstClear && (playedStage === 777 || playedStage === MAX_MINIGAME_STAGE)) {
      sim.launchFireworksShow(playedStage === MAX_MINIGAME_STAGE ? 18 : 10);
    }

    // Bước B: Dò Mìn rút giờ xây mạnh ×1.5 (nguồn xây dựng & phân ủ)
    const rawReduceSec =
      mode === 'caro' ? Math.round(streakInfo.rawReduceSec * 1.5) : streakInfo.rawReduceSec;
    const buildReduction = sim.applyConstructionReductionFromGameplay(
      rawReduceSec,
      'Đại Sảnh Khảo Thí'
    );
    const specialtyReward = applyMinigameFarmSpecialtyReward(sim, mode, {
      isFirstClear,
      isBossOrFeatured: featuredBonusApplied || playedStage % 25 === 0,
      extraSickleBonus,
    });

    let leaderboardRankUp: LeaderboardRankChange | undefined;
    if (isScoredMode && !suppressCompetitive) {
      const sessionPts = Math.max(
        950 + playedStage * 80,
        Math.round(sessionMetrics?.sessionScore ?? 0)
      );
      leaderboardRankUp = recordMinigameSessionResult(sim.state, mode, {
        previousClearedStage: prevCleared,
        clearedStage: newCleared,
        sessionScore: sessionPts,
        efficiency: sessionMetrics?.efficiency,
        streak: m3.winStreak,
        previousRankOverride: prevLbRank,
      });
    }

    sim.audio.playLevelUp();
    if (starsEarned > 0) sim.onRewardFly?.('stars', starsEarned);
    if (goldEarned > 0) sim.onRewardFly?.('galleons', goldEarned);
    if (sandEarned > 0) sim.onRewardFly?.('sand', sandEarned);
    sim.advanceTutorialStep('earn_magic_star');
    if (!suppressCompetitive) {
      if (!sessionMetrics?.skipPlayCount) {
        trialsRecordMinigamePlay(sim, mode, false, isFirstClear);
      }
      if (
        sessionMetrics?.proofOfPlay &&
        typeof enqueueProofOfPlay === 'function' &&
        verifyProofOfPlayEnvelope(sessionMetrics.proofOfPlay, { expectedGameId: mode }).ok
      ) {
        enqueueProofOfPlay(sessionMetrics.proofOfPlay);
      }
    }
    sim.saveToStorage();
    if (isScoredMode && !suppressCompetitive) {
      void submitPlayerCloudLeaderboardEntry(sim.state, mode);
    }
    sim.onUiChange?.();

    return {
      starsEarned,
      sandEarned,
      goldEarned,
      xpEarned,
      newlyRestoredPainting,
      nextStage,
      featuredBonusApplied,
      newMasterLevel: lvRes.newLevel,
      isMasterReplay: !isFirstClear,
      buildReduction,
      leaderboardRankUp,
      specialtyReward,
    };
}
